'use client';

import { useState, useRef } from 'react';
import { FileUp, X, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const ACCEPTED_MIME = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const MAX_SIZE = 5 * 1024 * 1024;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ResumeUploadFlow() {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function validateFile(f: File): string | null {
    if (!ACCEPTED_MIME.includes(f.type)) {
      return 'Only PDF and DOCX files are accepted';
    }
    if (f.size > MAX_SIZE) {
      return `File too large (${formatBytes(f.size)}). Maximum is 5 MB`;
    }
    return null;
  }

  function processFile(f: File) {
    const err = validateFile(f);
    if (err) {
      setError(err);
      setFile(null);
    } else {
      setError(null);
      setFile(f);
    }
  }

  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragOver(true);
  }

  function handleDragLeave(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragOver(false);
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) processFile(dropped);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (selected) processFile(selected);
  }

  function handleUpload() {
    toast.info('Resume parsing is coming in Phase 5. Stay tuned!');
  }

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <div
        className={cn(
          'border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors duration-150',
          dragOver && 'border-emerald-400 bg-emerald-50',
          !dragOver && !error && 'border-slate-200 hover:border-slate-300 bg-slate-50/50',
          error && 'border-red-200 bg-red-50',
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          onChange={handleInputChange}
        />

        {file ? (
          <div className="flex items-center justify-center gap-3">
            <FileUp className="h-8 w-8 text-emerald-500 flex-shrink-0" />
            <div className="text-left min-w-0">
              <p className="font-medium text-slate-900 truncate">{file.name}</p>
              <p className="text-sm text-slate-500">{formatBytes(file.size)}</p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
                setError(null);
              }}
              className="ml-2 text-slate-400 hover:text-slate-600 flex-shrink-0"
              aria-label="Remove file"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <FileUp className="h-10 w-10 text-slate-400 mx-auto" />
            <p className="font-medium text-slate-700">
              {dragOver ? 'Drop your file here' : 'Drag & drop or click to upload'}
            </p>
            <p className="text-sm text-slate-400">PDF or DOCX · Max 5 MB</p>
          </div>
        )}
      </div>

      {error && <p className="text-sm text-red-600 text-center">{error}</p>}

      <Button
        className="w-full h-11 bg-slate-900 hover:bg-slate-800"
        disabled={!file}
        onClick={handleUpload}
        type="button"
      >
        <Upload className="mr-2 h-4 w-4" />
        Parse Resume
      </Button>
    </div>
  );
}
