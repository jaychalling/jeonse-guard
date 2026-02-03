import {
  RiskFactor,
  SafetyFactor,
  ScoreBreakdown,
  MortgageInfo,
  OwnershipInfo,
} from '@/types/analysis';

const BASELINE_SCORE = 50;

export interface RiskFactorConfig {
  type: string;
  points: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
}

// Risk factor point deductions
export const RISK_FACTORS: Record<string, RiskFactorConfig> = {
  AUCTION: {
    type: '경매 진행 중',
    points: -40,
    severity: 'critical',
  },
  SEIZURE: {
    type: '압류/가압류',
    points: -30,
    severity: 'critical',
  },
  PERSONAL_MORTGAGE: {
    type: '개인 근저당',
    points: -25,
    severity: 'high',
  },
  LEASE_MORTGAGE_OVERLAP: {
    type: '전세권 + 근저당 중복',
    points: -25,
    severity: 'high',
  },
  CORPORATE_PERSONAL_COMBO: {
    type: '법인 소유 + 개인 근저당',
    points: -30,
    severity: 'critical',
  },
  MULTIPLE_MORTGAGES: {
    type: '다중 근저당 (3개 이상)',
    points: -20,
    severity: 'high',
  },
  EXCESSIVE_MORTGAGE_RATIO: {
    type: '과다 채권최고액 (80% 초과)',
    points: -20,
    severity: 'high',
  },
  RECENT_OWNERSHIP_CHANGE: {
    type: '최근 소유권 변경 (1년 이내)',
    points: -15,
    severity: 'medium',
  },
};

// Safety factor point additions
export const SAFETY_FACTORS: Record<string, { type: string; points: number }> = {
  REGISTERED_LEASE: {
    type: '전세권 설정',
    points: 15,
  },
  CLEAN_OWNERSHIP: {
    type: '깨끗한 소유권 이력',
    points: 15,
  },
  BANK_MORTGAGES_ONLY: {
    type: '은행 근저당만 존재',
    points: 10,
  },
  LONG_TERM_OWNERSHIP: {
    type: '장기 소유 (3년 이상)',
    points: 10,
  },
  LOW_MORTGAGE_RATIO: {
    type: '낮은 담보 비율 (50% 이하)',
    points: 10,
  },
};

export function calculateRiskScore(
  riskFactors: RiskFactor[],
  safetyFactors: SafetyFactor[]
): ScoreBreakdown {
  const riskDeductions = riskFactors.reduce((sum, factor) => sum + factor.points, 0);
  const safetyAdditions = safetyFactors.reduce((sum, factor) => sum + factor.points, 0);

  let finalScore = BASELINE_SCORE + riskDeductions + safetyAdditions;

  // Clamp score to 0-100 range
  finalScore = Math.max(0, Math.min(100, finalScore));

  return {
    baseline: BASELINE_SCORE,
    riskDeductions,
    safetyAdditions,
    finalScore: Math.round(finalScore),
  };
}

export function getRiskLevel(score: number): 'safe' | 'caution' | 'dangerous' {
  if (score <= 30) return 'safe';
  if (score <= 60) return 'caution';
  return 'dangerous';
}

export function getRiskLevelKo(level: 'safe' | 'caution' | 'dangerous'): string {
  const levels = {
    safe: '안전',
    caution: '주의',
    dangerous: '위험',
  };
  return levels[level];
}

export function getRiskLevelColor(level: 'safe' | 'caution' | 'dangerous'): string {
  const colors = {
    safe: 'text-green-600 dark:text-green-400',
    caution: 'text-yellow-600 dark:text-yellow-400',
    dangerous: 'text-red-600 dark:text-red-400',
  };
  return colors[level];
}

export function getRiskLevelBadgeColor(level: 'safe' | 'caution' | 'dangerous'): string {
  const colors = {
    safe: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    caution: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    dangerous: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };
  return colors[level];
}

// Helper functions to detect risk factors from parsed data
export function detectHasSeizure(text: string): boolean {
  const seizureKeywords = ['압류', '가압류', '강제경매'];
  return seizureKeywords.some(keyword => text.includes(keyword));
}

export function detectHasAuction(text: string): boolean {
  const auctionKeywords = ['경매', '경매 진행', '경매개시'];
  return auctionKeywords.some(keyword => text.includes(keyword));
}

export function detectPersonalMortgages(mortgages: MortgageInfo[]): boolean {
  return mortgages.some(m => m.mortgageType === 'personal');
}

export function detectMultipleMortgages(mortgages: MortgageInfo[]): boolean {
  return mortgages.length >= 3;
}

export function detectRecentOwnershipChange(ownership: OwnershipInfo[]): boolean {
  if (ownership.length === 0) return false;

  const latestOwnership = ownership[ownership.length - 1];
  const acquisitionDate = new Date(latestOwnership.acquisitionDate);
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

  return acquisitionDate > oneYearAgo;
}

export function detectLongTermOwnership(ownership: OwnershipInfo[]): boolean {
  if (ownership.length === 0) return false;

  const latestOwnership = ownership[ownership.length - 1];
  const acquisitionDate = new Date(latestOwnership.acquisitionDate);
  const threeYearsAgo = new Date();
  threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);

  return acquisitionDate <= threeYearsAgo;
}

export function calculateMortgageRatio(
  totalMortgageAmount: number,
  propertyValue: number
): number {
  if (propertyValue === 0) return 0;
  return (totalMortgageAmount / propertyValue) * 100;
}

export function detectBankMortgagesOnly(mortgages: MortgageInfo[]): boolean {
  if (mortgages.length === 0) return false;
  return mortgages.every(m => m.mortgageType === 'bank');
}
