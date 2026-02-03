'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  PropertyInfo as PropertyInfoType,
  OwnershipInfo,
  MortgageInfo,
} from '@/types/analysis';
import { Building, User, DollarSign } from 'lucide-react';

interface PropertyInfoProps {
  propertyInfo: PropertyInfoType;
  ownership: OwnershipInfo[];
  mortgages: MortgageInfo[];
}

export function PropertyInfo({
  propertyInfo,
  ownership,
  mortgages,
}: PropertyInfoProps) {
  const totalMortgageAmount = mortgages.reduce(
    (sum, m) => sum + m.mortgageAmount,
    0
  );

  return (
    <div className="space-y-4">
      {/* Property Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5" />
            부동산 정보
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">소재지</p>
              <p className="font-medium">{propertyInfo.address}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">부동산 종류</p>
              <p className="font-medium">{propertyInfo.propertyType}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">면적</p>
              <p className="font-medium">{propertyInfo.area}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">등기일자</p>
              <p className="font-medium">{propertyInfo.registrationDate}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ownership Information */}
      {ownership.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              소유권 정보 (甲區)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {ownership.map((owner, index) => (
              <div key={index}>
                {index > 0 && <Separator className="my-4" />}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      소유자
                    </span>
                    <span className="font-medium">{owner.ownerName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      소유권 종류
                    </span>
                    <span className="font-medium">{owner.ownershipType}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      취득일자
                    </span>
                    <span className="font-medium">{owner.acquisitionDate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      취득원인
                    </span>
                    <span className="font-medium">{owner.acquisitionCause}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Mortgage Information */}
      {mortgages.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              근저당 정보 (乙區)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mortgages.map((mortgage, index) => (
              <div key={index}>
                {index > 0 && <Separator className="my-4" />}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      채권자
                    </span>
                    <span className="font-medium">{mortgage.creditor}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      채무자
                    </span>
                    <span className="font-medium">{mortgage.debtorName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      채권최고액
                    </span>
                    <span className="font-bold text-lg">
                      {mortgage.mortgageAmount.toLocaleString('ko-KR')}원
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      설정일자
                    </span>
                    <span className="font-medium">
                      {mortgage.registrationDate}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      근저당 유형
                    </span>
                    <span
                      className={`font-medium ${
                        mortgage.mortgageType === 'bank'
                          ? 'text-green-600'
                          : mortgage.mortgageType === 'personal'
                          ? 'text-red-600'
                          : ''
                      }`}
                    >
                      {mortgage.mortgageType === 'bank'
                        ? '은행'
                        : mortgage.mortgageType === 'personal'
                        ? '개인'
                        : '기타'}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            <Separator />

            <div className="flex items-center justify-between pt-2">
              <span className="font-bold">총 채권최고액</span>
              <span className="font-bold text-xl">
                {totalMortgageAmount.toLocaleString('ko-KR')}원
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {mortgages.length === 0 && ownership.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center p-8 text-muted-foreground">
            <p>추가 소유권 또는 근저당 정보가 없습니다.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
