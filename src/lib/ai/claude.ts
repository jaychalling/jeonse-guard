import Anthropic from '@anthropic-ai/sdk';
import { ANALYSIS_SYSTEM_PROMPT, ANALYSIS_USER_PROMPT } from './prompt';
import {
  AnalysisResult,
  RiskFactor,
  SafetyFactor,
  PropertyInfo,
  OwnershipInfo,
  MortgageInfo,
} from '@/types/analysis';
import {
  calculateRiskScore,
  getRiskLevel,
  RISK_FACTORS,
  SAFETY_FACTORS,
  detectHasSeizure,
  detectHasAuction,
  detectPersonalMortgages,
  detectMultipleMortgages,
  detectRecentOwnershipChange,
  detectLongTermOwnership,
  detectBankMortgagesOnly,
} from '@/utils/scoring';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

interface ClaudeAnalysisResponse {
  propertyInfo: PropertyInfo;
  ownership: OwnershipInfo[];
  mortgages: MortgageInfo[];
  hasSeizure: boolean;
  hasAuction: boolean;
  hasLeaseRight: boolean;
  summary: string;
}

export async function analyzeDocumentWithClaude(
  imageBase64: string,
  mimeType: string
): Promise<AnalysisResult> {
  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      temperature: 0,
      system: ANALYSIS_SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mimeType as 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif',
                data: imageBase64,
              },
            },
            {
              type: 'text',
              text: ANALYSIS_USER_PROMPT,
            },
          ],
        },
      ],
    });

    // Extract JSON from response
    const textContent = message.content.find((c) => c.type === 'text');
    if (!textContent || textContent.type !== 'text') {
      throw new Error('No text content in Claude response');
    }

    // Parse JSON response
    const jsonMatch = textContent.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No valid JSON found in Claude response');
    }

    const parsedData: ClaudeAnalysisResponse = JSON.parse(jsonMatch[0]);

    // Calculate risk factors
    const riskFactors: RiskFactor[] = [];
    const safetyFactors: SafetyFactor[] = [];

    // Check for critical risk factors
    if (parsedData.hasAuction) {
      riskFactors.push({
        type: RISK_FACTORS.AUCTION.type,
        description: '경매가 진행 중인 부동산으로, 매우 위험합니다.',
        points: RISK_FACTORS.AUCTION.points,
        severity: RISK_FACTORS.AUCTION.severity,
      });
    }

    if (parsedData.hasSeizure) {
      riskFactors.push({
        type: RISK_FACTORS.SEIZURE.type,
        description: '압류 또는 가압류가 설정되어 있어 법적 분쟁 가능성이 있습니다.',
        points: RISK_FACTORS.SEIZURE.points,
        severity: RISK_FACTORS.SEIZURE.severity,
      });
    }

    // Check mortgage-related risks
    const hasPersonalMortgages = detectPersonalMortgages(parsedData.mortgages);
    if (hasPersonalMortgages) {
      riskFactors.push({
        type: RISK_FACTORS.PERSONAL_MORTGAGE.type,
        description: '개인 간 근저당이 설정되어 있어 위험도가 높습니다.',
        points: RISK_FACTORS.PERSONAL_MORTGAGE.points,
        severity: RISK_FACTORS.PERSONAL_MORTGAGE.severity,
      });
    }

    if (parsedData.hasLeaseRight && parsedData.mortgages.length > 0) {
      riskFactors.push({
        type: RISK_FACTORS.LEASE_MORTGAGE_OVERLAP.type,
        description: '전세권과 근저당이 중복 설정되어 있어 권리 충돌 가능성이 있습니다.',
        points: RISK_FACTORS.LEASE_MORTGAGE_OVERLAP.points,
        severity: RISK_FACTORS.LEASE_MORTGAGE_OVERLAP.severity,
      });
    }

    if (detectMultipleMortgages(parsedData.mortgages)) {
      riskFactors.push({
        type: RISK_FACTORS.MULTIPLE_MORTGAGES.type,
        description: '3개 이상의 근저당이 설정되어 과다 채무 상태일 수 있습니다.',
        points: RISK_FACTORS.MULTIPLE_MORTGAGES.points,
        severity: RISK_FACTORS.MULTIPLE_MORTGAGES.severity,
      });
    }

    if (detectRecentOwnershipChange(parsedData.ownership)) {
      riskFactors.push({
        type: RISK_FACTORS.RECENT_OWNERSHIP_CHANGE.type,
        description: '최근 1년 이내 소유권이 변경되어 전세 사기 가능성을 확인해야 합니다.',
        points: RISK_FACTORS.RECENT_OWNERSHIP_CHANGE.points,
        severity: RISK_FACTORS.RECENT_OWNERSHIP_CHANGE.severity,
      });
    }

    // Check safety factors
    if (parsedData.hasLeaseRight && parsedData.mortgages.length === 0) {
      safetyFactors.push({
        type: SAFETY_FACTORS.REGISTERED_LEASE.type,
        description: '전세권이 설정되어 있어 임차인의 권리가 법적으로 보호됩니다.',
        points: SAFETY_FACTORS.REGISTERED_LEASE.points,
      });
    }

    if (detectBankMortgagesOnly(parsedData.mortgages)) {
      safetyFactors.push({
        type: SAFETY_FACTORS.BANK_MORTGAGES_ONLY.type,
        description: '은행 근저당만 설정되어 있어 신뢰도가 높습니다.',
        points: SAFETY_FACTORS.BANK_MORTGAGES_ONLY.points,
      });
    }

    if (detectLongTermOwnership(parsedData.ownership)) {
      safetyFactors.push({
        type: SAFETY_FACTORS.LONG_TERM_OWNERSHIP.type,
        description: '3년 이상 장기 소유로 안정적인 소유 상태입니다.',
        points: SAFETY_FACTORS.LONG_TERM_OWNERSHIP.points,
      });
    }

    if (
      !parsedData.hasSeizure &&
      !parsedData.hasAuction &&
      parsedData.ownership.length === 1
    ) {
      safetyFactors.push({
        type: SAFETY_FACTORS.CLEAN_OWNERSHIP.type,
        description: '소유권 이력이 깨끗하고 법적 문제가 없습니다.',
        points: SAFETY_FACTORS.CLEAN_OWNERSHIP.points,
      });
    }

    // Calculate final risk score
    const scoreBreakdown = calculateRiskScore(riskFactors, safetyFactors);
    const riskLevel = getRiskLevel(scoreBreakdown.finalScore);

    // Generate recommendations
    const recommendations: string[] = [];
    if (riskLevel === 'dangerous') {
      recommendations.push('⚠️ 전세 계약을 체결하지 않는 것을 강력히 권장합니다.');
      recommendations.push('법무사 또는 변호사와 상담하여 법적 검토를 받으세요.');
    } else if (riskLevel === 'caution') {
      recommendations.push('⚠️ 추가 서류 확인 및 전문가 상담이 필요합니다.');
      recommendations.push('등기부등본 말소 사항을 꼼꼼히 확인하세요.');
      recommendations.push('전세금 반환 보증보험 가입을 권장합니다.');
    } else {
      recommendations.push('✅ 비교적 안전한 전세 계약이 가능합니다.');
      recommendations.push('그래도 계약 전 최신 등기부등본을 다시 확인하세요.');
    }

    if (parsedData.mortgages.length > 0) {
      const totalMortgage = parsedData.mortgages.reduce(
        (sum, m) => sum + m.mortgageAmount,
        0
      );
      recommendations.push(
        `총 근저당 채권최고액: ${totalMortgage.toLocaleString('ko-KR')}원`
      );
    }

    return {
      propertyInfo: parsedData.propertyInfo,
      ownership: parsedData.ownership,
      mortgages: parsedData.mortgages,
      riskScore: scoreBreakdown.finalScore,
      riskLevel,
      scoreBreakdown,
      riskFactors,
      safetyFactors,
      recommendations,
      summary: parsedData.summary,
    };
  } catch (error) {
    console.error('Claude analysis error:', error);
    throw new Error('문서 분석 중 오류가 발생했습니다. 다시 시도해주세요.');
  }
}
