export interface PropertyInfo {
  address: string;
  propertyType: string;
  area: string;
  registrationDate: string;
}

export interface OwnershipInfo {
  ownerName: string;
  ownershipType: string;
  acquisitionDate: string;
  acquisitionCause: string;
}

export interface MortgageInfo {
  creditor: string;
  debtorName: string;
  mortgageAmount: number;
  registrationDate: string;
  mortgageType: 'bank' | 'personal' | 'other';
}

export interface RiskFactor {
  type: string;
  description: string;
  points: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
}

export interface SafetyFactor {
  type: string;
  description: string;
  points: number;
}

export interface ScoreBreakdown {
  baseline: number;
  riskDeductions: number;
  safetyAdditions: number;
  finalScore: number;
}

export interface AnalysisResult {
  propertyInfo: PropertyInfo;
  ownership: OwnershipInfo[];
  mortgages: MortgageInfo[];
  riskScore: number;
  riskLevel: 'safe' | 'caution' | 'dangerous';
  scoreBreakdown: ScoreBreakdown;
  riskFactors: RiskFactor[];
  safetyFactors: SafetyFactor[];
  recommendations: string[];
  summary: string;
}

export interface AnalysisRequest {
  documentUrl: string;
  userId: string;
  isFreeTrial: boolean;
}
