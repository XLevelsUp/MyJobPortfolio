'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, FileUp, PenLine, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ResumeUploadFlow } from '@/components/dashboard/resume-upload-flow';
import { ManualCreationFlow } from '@/components/dashboard/manual-creation-flow';

function NewPortfolioContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const method = searchParams.get('method');

  if (method === 'upload') {
    return (
      <div className="p-6 lg:p-8 space-y-6">
        <div>
          <Link
            href="/dashboard/portfolio/new"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors duration-150 mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Upload Resume</h1>
          <p className="text-slate-500 mt-1">
            Upload your resume and we&apos;ll extract your details
            automatically
          </p>
        </div>
        <ResumeUploadFlow />
      </div>
    );
  }

  if (method === 'manual') {
    return (
      <div className="p-6 lg:p-8 space-y-6">
        <div>
          <Link
            href="/dashboard/portfolio/new"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors duration-150 mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">
            Build your portfolio
          </h1>
          <p className="text-slate-500 mt-1">
            Fill in your details step by step
          </p>
        </div>
        <ManualCreationFlow />
      </div>
    );
  }

  // Method selection screen
  return (
    <div className="p-6 lg:p-8 flex flex-col items-center justify-center min-h-[70vh]">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center space-y-2">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors duration-150 mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">
            How would you like to start?
          </h1>
          <p className="text-slate-500">
            Choose a method to create your portfolio
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() =>
              router.push('/dashboard/portfolio/new?method=upload')
            }
            className="text-left rounded-xl border border-slate-200 bg-white p-6 hover:shadow-md hover:border-slate-300 transition-all duration-150 space-y-4"
          >
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <FileUp className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-900">Upload Resume</p>
              <p className="text-sm text-slate-500 mt-1">
                Upload PDF or DOCX. We&apos;ll extract your name, experience,
                education, and skills automatically.
              </p>
            </div>
            <Button
              size="sm"
              className="bg-slate-900 hover:bg-slate-800 pointer-events-none"
              tabIndex={-1}
            >
              Upload Resume
            </Button>
          </button>

          <button
            type="button"
            onClick={() =>
              router.push('/dashboard/portfolio/new?method=manual')
            }
            className="text-left rounded-xl border border-slate-200 bg-white p-6 hover:shadow-md hover:border-slate-300 transition-all duration-150 space-y-4"
          >
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
              <PenLine className="h-6 w-6 text-slate-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-900">Build Manually</p>
              <p className="text-sm text-slate-500 mt-1">
                Start from scratch. Fill in your basic info, skills, and links
                step by step.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="pointer-events-none"
              tabIndex={-1}
            >
              Start from Scratch
            </Button>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function NewPortfolioPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
        </div>
      }
    >
      <NewPortfolioContent />
    </Suspense>
  );
}
