'use client';

import { X, FileText, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatFileSize, isImageFile, isPdfFile } from '@/utils/validation';
import { useState, useEffect } from 'react';

interface FilePreviewProps {
  file: File;
  onRemove: () => void;
  uploading?: boolean;
}

export function FilePreview({ file, onRemove, uploading = false }: FilePreviewProps) {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (isImageFile(file)) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }

    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [file]);

  return (
    <Card className="p-4">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          {preview ? (
            <div className="relative w-20 h-20 rounded-md overflow-hidden bg-muted">
              <img
                src={preview}
                alt={file.name}
                className="w-full h-full object-cover"
              />
            </div>
          ) : isPdfFile(file) ? (
            <div className="w-20 h-20 rounded-md bg-red-50 dark:bg-red-950 flex items-center justify-center">
              <FileText className="h-10 w-10 text-red-500" />
            </div>
          ) : (
            <div className="w-20 h-20 rounded-md bg-muted flex items-center justify-center">
              <ImageIcon className="h-10 w-10 text-muted-foreground" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className="font-medium truncate">{file.name}</p>
          <p className="text-sm text-muted-foreground">
            {formatFileSize(file.size)}
          </p>
          {uploading && (
            <p className="text-sm text-primary mt-1">업로드 중...</p>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={onRemove}
          disabled={uploading}
          className="flex-shrink-0"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
