'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, X, AlertCircle, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { validateFile, formatFileSize } from '@/utils/validation';
import { FilePreview } from './FilePreview';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  onFileRemove: () => void;
  selectedFile: File | null;
  uploading?: boolean;
}

export function FileUploader({
  onFileSelect,
  onFileRemove,
  selectedFile,
  uploading = false,
}: FileUploaderProps) {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setError(null);

      if (acceptedFiles.length === 0) {
        setError('파일을 선택해주세요.');
        return;
      }

      const file = acceptedFiles[0];
      const validation = validateFile(file);

      if (!validation.valid) {
        setError(validation.error || '유효하지 않은 파일입니다.');
        return;
      }

      onFileSelect(file);
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
    multiple: false,
    disabled: uploading,
  });

  const handleRemove = () => {
    setError(null);
    onFileRemove();
  };

  const handleCameraCapture = () => {
    // Trigger file input with camera capture mode
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment'; // Use back camera on mobile
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const validation = validateFile(file);
        if (!validation.valid) {
          setError(validation.error || '유효하지 않은 파일입니다.');
          return;
        }
        onFileSelect(file);
      }
    };
    input.click();
  };

  if (selectedFile) {
    return (
      <div className="w-full">
        <FilePreview file={selectedFile} onRemove={handleRemove} uploading={uploading} />
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-lg p-8 md:p-12 text-center cursor-pointer
          transition-colors duration-200
          ${isDragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'}
          ${uploading ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary hover:bg-accent/50'}
        `}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">
          {isDragActive ? '파일을 여기에 놓으세요' : '등기부등본 업로드'}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          파일을 드래그하거나 클릭하여 업로드하세요
        </p>
        <p className="text-xs text-muted-foreground">
          JPG, PNG, PDF (최대 10MB)
        </p>
      </div>

      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={open}
          disabled={uploading}
          className="flex-1"
        >
          <File className="mr-2 h-4 w-4" />
          파일 선택
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleCameraCapture}
          disabled={uploading}
          className="flex-1"
        >
          <Camera className="mr-2 h-4 w-4" />
          사진 촬영
        </Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="text-xs text-muted-foreground space-y-1">
        <p>📌 등기부등본 전체 페이지를 선명하게 촬영해주세요</p>
        <p>📌 개인정보는 분석 후 즉시 삭제됩니다</p>
      </div>
    </div>
  );
}
