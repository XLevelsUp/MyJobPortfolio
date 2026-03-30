'use client';

import { useRouter } from 'next/navigation';
import { FolderOpen, Plus } from 'lucide-react';

import { usePortfolios } from '@/hooks/use-portfolios';
import { PortfolioCard } from '@/components/dashboard/portfolio-card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function PortfoliosPage() {
  const router = useRouter();
  const { portfolios, isLoading } = usePortfolios();

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Portfolios</h1>
          <p className="text-slate-500 mt-1">
            {isLoading
              ? 'Loading...'
              : `${portfolios.length} ${portfolios.length === 1 ? 'portfolio' : 'portfolios'}`}
          </p>
        </div>
        <Button
          onClick={() => router.push('/dashboard/portfolio/new')}
          className="bg-slate-900 hover:bg-slate-800"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Portfolio
        </Button>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-48 w-full rounded-xl" />
          ))}
        </div>
      ) : portfolios.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-slate-200 rounded-xl">
          <FolderOpen className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <p className="text-lg font-medium text-slate-700">
            No portfolios yet
          </p>
          <p className="text-sm text-slate-400 mb-6">
            Create your first portfolio to showcase your work
          </p>
          <Button
            onClick={() => router.push('/dashboard/portfolio/new')}
            className="bg-slate-900 hover:bg-slate-800"
          >
            <Plus className="mr-2 h-4 w-4" />
            Create Portfolio
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {portfolios.map((portfolio) => (
            <PortfolioCard
              key={portfolio.id}
              portfolio={portfolio}
              variant="grid"
              onDelete={() => {}}
            />
          ))}
        </div>
      )}
    </div>
  );
}
