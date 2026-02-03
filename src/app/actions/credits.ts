'use server';

import { getCurrentUser } from './auth';
import {
  getCreditStatus,
  getAnalysisCount,
  getRemainingAnalyses,
} from '@/lib/credits/manager';

export async function checkCreditStatus() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  return await getCreditStatus(user.id);
}

export async function getUserAnalysisStats() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const [totalAnalyses, remaining] = await Promise.all([
    getAnalysisCount(user.id),
    getRemainingAnalyses(user.id),
  ]);

  return {
    totalAnalyses,
    remainingAnalyses: remaining.total,
    isFreeTrial: remaining.isFreeTrial,
  };
}
