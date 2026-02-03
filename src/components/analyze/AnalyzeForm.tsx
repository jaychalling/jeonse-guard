'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileUploader } from '@/components/upload/FileUploader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface AnalyzeFormProps {
  canAnalyze: boolean;
}

export function AnalyzeForm({ canAnalyze }: AnalyzeFormProps) {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setError(null);
  };

  const handleFileRemove = () => {
    setFile(null);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      setError('파일을 선택해주세요.');
      return;
    }

    if (!canAnalyze) {
      setError('분석 크레딧이 부족합니다. 크레딧을 구매해주세요.');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '분석 중 오류가 발생했습니다.');
      }

      toast.success('분석이 완료되었습니다!');
      router.push(`/results/${data.analysisId}`);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : '분석 중 오류가 발생했습니다.';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>등기부등본 업로드</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <FileUploader
            onFileSelect={handleFileSelect}
            onFileRemove={handleFileRemove}
            selectedFile={file}
            uploading={uploading}
          />

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {!canAnalyze && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                분석 크레딧이 부족합니다.{' '}
                <a href="/payment" className="underline font-medium">
                  크레딧을 구매
                </a>
                하여 계속 이용하세요.
              </AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={!file || uploading || !canAnalyze}
          >
            {uploading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                분석 중... (최대 60초 소요)
              </>
            ) : (
              '분석 시작하기'
            )}
          </Button>

          <div className="text-xs text-muted-foreground space-y-1 bg-muted p-4 rounded-lg">
            <p className="font-medium">📌 분석 안내</p>
            <ul className="space-y-1 ml-4">
              <li>• AI가 등기부등본을 분석하여 전세 사기 위험도를 평가합니다</li>
              <li>• 분석에는 약 30-60초가 소요됩니다</li>
              <li>• 개인정보는 분석 완료 후 즉시 삭제됩니다</li>
              <li>• 분석 결과는 참고용이며, 법적 효력은 없습니다</li>
            </ul>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
