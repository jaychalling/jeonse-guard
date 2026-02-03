import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { analyzeDocumentWithClaude } from '@/lib/ai/claude';
import { analyzeDocumentWithGemini } from '@/lib/ai/gemini';
import { rateLimit, RATE_LIMIT_CONFIGS } from '@/lib/rate-limit/limiter';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Check authentication
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: '로그인이 필요합니다.' },
        { status: 401 }
      );
    }

    // Rate limiting: 10 requests per hour per user
    const rateLimitResult = rateLimit(
      `analyze:${user.id}`,
      RATE_LIMIT_CONFIGS.analyze
    );

    if (!rateLimitResult.success) {
      const resetDate = new Date(rateLimitResult.reset);
      return NextResponse.json(
        {
          error: `요청 한도를 초과했습니다. ${resetDate.toLocaleTimeString('ko-KR')}에 다시 시도해주세요.`,
          rateLimitExceeded: true,
          resetTime: rateLimitResult.reset,
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': rateLimitResult.reset.toString(),
          },
        }
      );
    }

    // Get user profile to check credits and free trial
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json(
        { error: '사용자 정보를 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    // Check if user has available analysis (free trial or credits)
    const isFreeTrial = !profile.free_trial_used;
    const hasCredits = profile.credits > 0;

    if (!isFreeTrial && !hasCredits) {
      return NextResponse.json(
        {
          error: '분석 크레딧이 부족합니다. 크레딧을 구매해주세요.',
          needsPurchase: true,
        },
        { status: 403 }
      );
    }

    // Parse multipart form data
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: '파일이 제공되지 않았습니다.' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'JPG, PNG, PDF 파일만 업로드 가능합니다.' },
        { status: 400 }
      );
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: '파일 크기는 10MB를 초과할 수 없습니다.' },
        { status: 400 }
      );
    }

    // Upload file to Supabase Storage
    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}/${Date.now()}.${fileExt}`;

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('documents')
      .upload(fileName, file, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return NextResponse.json(
        { error: '파일 업로드에 실패했습니다.' },
        { status: 500 }
      );
    }

    // Get public URL for the uploaded file
    const {
      data: { publicUrl },
    } = supabase.storage.from('documents').getPublicUrl(fileName);

    // Convert file to base64 for AI API
    const buffer = await file.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');

    // Analyze document with Claude, fallback to Gemini if Claude fails
    let analysisResult;
    let usedProvider = 'claude';

    try {
      analysisResult = await analyzeDocumentWithClaude(base64, file.type);
    } catch (claudeError) {
      console.error('Claude analysis failed, falling back to Gemini:', claudeError);
      usedProvider = 'gemini';
      try {
        analysisResult = await analyzeDocumentWithGemini(base64, file.type);
      } catch (geminiError) {
        console.error('Gemini fallback also failed:', geminiError);
        throw new Error('AI 분석 서비스를 이용할 수 없습니다. 잠시 후 다시 시도해주세요.');
      }
    }

    // Save analysis to database
    const { data: analysis, error: insertError } = await supabase
      .from('analyses')
      .insert({
        user_id: user.id,
        document_url: publicUrl,
        risk_score: analysisResult.riskScore,
        score_breakdown: analysisResult.scoreBreakdown,
        risk_factors: analysisResult.riskFactors,
        safety_factors: analysisResult.safetyFactors,
        recommendations: analysisResult.recommendations,
        raw_ai_response: analysisResult,
        is_free_trial: isFreeTrial,
        status: 'completed',
      })
      .select()
      .single();

    if (insertError) {
      console.error('Insert error:', insertError);
      return NextResponse.json(
        { error: '분석 결과 저장에 실패했습니다.' },
        { status: 500 }
      );
    }

    // Update user profile (use free trial or deduct credit)
    if (isFreeTrial) {
      await supabase
        .from('users')
        .update({ free_trial_used: true })
        .eq('id', user.id);
    } else {
      await supabase
        .from('users')
        .update({ credits: profile.credits - 1 })
        .eq('id', user.id);
    }

    // Return analysis result with analysis ID
    return NextResponse.json({
      success: true,
      analysisId: analysis.id,
      result: analysisResult,
    });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : '분석 중 오류가 발생했습니다.',
      },
      { status: 500 }
    );
  }
}

export const runtime = 'nodejs';
export const maxDuration = 60; // 60 seconds timeout for analysis
