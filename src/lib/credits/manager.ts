import { createClient } from '@/lib/supabase/server';

export interface CreditStatus {
  hasFreeTrial: boolean;
  credits: number;
  canAnalyze: boolean;
  message: string;
}

export async function getCreditStatus(userId: string): Promise<CreditStatus> {
  const supabase = await createClient();

  const { data: profile, error } = await supabase
    .from('users')
    .select('free_trial_used, credits')
    .eq('id', userId)
    .single();

  if (error || !profile) {
    return {
      hasFreeTrial: false,
      credits: 0,
      canAnalyze: false,
      message: '사용자 정보를 찾을 수 없습니다.',
    };
  }

  const hasFreeTrial = !profile.free_trial_used;
  const credits = profile.credits || 0;
  const canAnalyze = hasFreeTrial || credits > 0;

  let message = '';
  if (hasFreeTrial) {
    message = '무료 체험 1회 사용 가능';
  } else if (credits > 0) {
    message = `분석 가능 횟수: ${credits}회`;
  } else {
    message = '크레딧이 부족합니다. 구매해주세요.';
  }

  return {
    hasFreeTrial,
    credits,
    canAnalyze,
    message,
  };
}

export async function useFreeTrial(userId: string): Promise<boolean> {
  const supabase = await createClient();

  const { error } = await supabase
    .from('users')
    .update({ free_trial_used: true })
    .eq('id', userId)
    .eq('free_trial_used', false); // Only update if not already used

  return !error;
}

export async function deductCredit(userId: string): Promise<boolean> {
  const supabase = await createClient();

  // Get current credits
  const { data: profile, error: fetchError } = await supabase
    .from('users')
    .select('credits')
    .eq('id', userId)
    .single();

  if (fetchError || !profile) {
    return false;
  }

  if (profile.credits <= 0) {
    return false;
  }

  // Deduct one credit
  const { error: updateError } = await supabase
    .from('users')
    .update({ credits: profile.credits - 1 })
    .eq('id', userId);

  return !updateError;
}

export async function addCredits(
  userId: string,
  amount: number
): Promise<boolean> {
  const supabase = await createClient();

  // Get current credits
  const { data: profile, error: fetchError } = await supabase
    .from('users')
    .select('credits')
    .eq('id', userId)
    .single();

  if (fetchError || !profile) {
    return false;
  }

  // Add credits
  const { error: updateError } = await supabase
    .from('users')
    .update({ credits: profile.credits + amount })
    .eq('id', userId);

  return !updateError;
}

export async function getAnalysisCount(userId: string): Promise<number> {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from('analyses')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId);

  if (error) {
    return 0;
  }

  return count || 0;
}

export async function getRemainingAnalyses(userId: string): Promise<{
  total: number;
  isFreeTrial: boolean;
}> {
  const status = await getCreditStatus(userId);

  if (status.hasFreeTrial) {
    return { total: 1, isFreeTrial: true };
  }

  return { total: status.credits, isFreeTrial: false };
}
