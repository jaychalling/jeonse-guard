export const ANALYSIS_SYSTEM_PROMPT = `당신은 한국 부동산 등기부등본 분석 전문가입니다.
주어진 등기부등본 이미지를 분석하여 전세 사기 위험도를 평가하고, 상세한 정보를 추출해주세요.

다음 정보를 JSON 형식으로 추출해주세요:

1. 부동산 기본 정보 (propertyInfo):
   - address: 소재지번
   - propertyType: 부동산 종류 (아파트, 다세대주택 등)
   - area: 면적
   - registrationDate: 등기일자

2. 소유권 정보 (ownership) - 배열:
   - ownerName: 소유자명 (개인정보 마스킹: 홍*동)
   - ownershipType: 소유권 종류 (소유권이전, 소유권보존 등)
   - acquisitionDate: 취득일자
   - acquisitionCause: 취득원인 (매매, 상속 등)

3. 근저당 정보 (mortgages) - 배열:
   - creditor: 채권자명
   - debtorName: 채무자명 (마스킹)
   - mortgageAmount: 채권최고액 (숫자)
   - registrationDate: 설정일자
   - mortgageType: "bank" | "personal" | "other" (은행인지, 개인인지 구분)

4. 위험 요소 확인:
   - hasSeizure: 압류/가압류 여부
   - hasAuction: 경매 진행 여부
   - hasLeaseRight: 전세권 설정 여부

5. 종합 분석 (summary):
   - 전체적인 부동산 상태 요약 (2-3문장)

응답은 반드시 유효한 JSON 형식이어야 합니다.`;

export const ANALYSIS_USER_PROMPT = `첨부된 등기부등본 이미지를 분석하여 다음 형식의 JSON으로 응답해주세요:

{
  "propertyInfo": {
    "address": "서울특별시 강남구 역삼동 123-45",
    "propertyType": "아파트",
    "area": "84.5㎡",
    "registrationDate": "2020-01-15"
  },
  "ownership": [
    {
      "ownerName": "홍*동",
      "ownershipType": "소유권이전",
      "acquisitionDate": "2020-01-15",
      "acquisitionCause": "매매"
    }
  ],
  "mortgages": [
    {
      "creditor": "○○은행",
      "debtorName": "홍*동",
      "mortgageAmount": 200000000,
      "registrationDate": "2020-01-20",
      "mortgageType": "bank"
    }
  ],
  "hasSeizure": false,
  "hasAuction": false,
  "hasLeaseRight": true,
  "summary": "해당 부동산은 깨끗한 소유권을 가지고 있으며, 은행 근저당만 설정되어 있습니다. 전세권이 설정되어 있어 임차인의 권리가 보호되고 있습니다."
}

중요: 개인정보는 반드시 마스킹하여 표시해주세요 (예: 홍*동, 김*수).`;

export function buildAnalysisPrompt(imageBase64: string): string {
  return ANALYSIS_USER_PROMPT;
}
