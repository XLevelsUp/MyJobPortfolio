'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  CheckCircle2,
  Eye,
  FileUp,
  PenLine,
  FolderOpen,
  Plus,
} from 'lucide-react';

import { usePortfolios } from '@/hooks/use-portfolios';
import { useAuth } from '@/hooks/use-auth';
import { StatsCard } from '@/components/dashboard/stats-card';
import { PortfolioCard } from '@/components/dashboard/portfolio-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getGreeting } from '@/lib/utils';

export default function DashboardPage() {
  const router = useRouter();
  const { portfolios, isLoading } = usePortfolios();
  const { user } = useAuth();

  const firstName = user?.name?.split(' ')[0] ?? 'there';
  const publishedCount = portfolios.filter(
    (p) => p.status === 'published',
  ).length;
  const recentPortfolios = portfolios.slice(0, 3);

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          {getGreeting()}, {firstName}
        </h1>
        <p className="text-slate-500 mt-1">
          Here&apos;s what&apos;s happening with your portfolios
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard
          title="Total Portfolios"
          value={portfolios.length}
          icon={LayoutDashboard}
          iconBg="bg-slate-100"
          iconColor="text-slate-600"
          isLoading={isLoading}
        />
        <StatsCard
          title="Published"
          value={publishedCount}
          icon={CheckCircle2}
          iconBg="bg-emerald-100"
          iconColor="text-emerald-600"
          isLoading={isLoading}
        />
        <StatsCard
          title="Total Views"
          value={0}
          icon={Eye}
          iconBg="bg-blue-100"
          iconColor="text-blue-600"
          isLoading={false}
        />
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Create New Portfolio
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card
            className="cursor-pointer hover:shadow-md transition-shadow duration-150 border-slate-100"
            onClick={() =>
              router.push('/dashboard/portfolio/new?method=upload')
            }
          >
            <CardContent className="p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileUp className="h-6 w-6 text-emerald-600" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-slate-900">Upload Resume</p>
                <p className="text-sm text-slate-500">
                  Upload your PDF or DOCX resume and we&apos;ll extract your
                  details automatically.
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-3 pointer-events-none"
                  tabIndex={-1}
                >
                  Upload Resume
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow duration-150 border-slate-100"
            onClick={() =>
              router.push('/dashboard/portfolio/new?method=manual')
            }
          >
            <CardContent className="p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <PenLine className="h-6 w-6 text-slate-600" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-slate-900">Create Manually</p>
                <p className="text-sm text-slate-500">
                  Build your portfolio step by step — fill in your details at
                  your own pace.
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-3 pointer-events-none"
                  tabIndex={-1}
                >
                  Start from Scratch
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent portfolios */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Your Portfolios
          </h2>
          <Link
            href="/dashboard/portfolios"
            className="text-sm text-slate-500 hover:text-slate-900 transition-colors duration-150"
          >
            View all →
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-[72px] w-full rounded-xl" />
            ))}
          </div>
        ) : recentPortfolios.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-slate-200 rounded-xl">
            <FolderOpen className="h-10 w-10 text-slate-300 mx-auto mb-3" />
            <p className="font-medium text-slate-700">No portfolios yet</p>
            <p className="text-sm text-slate-400 mb-4">
              Create your first portfolio to get started
            </p>
            <Button
              size="sm"
              onClick={() => router.push('/dashboard/portfolio/new')}
              className="bg-slate-900 hover:bg-slate-800"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Portfolio
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {recentPortfolios.map((portfolio) => (
              <PortfolioCard
                key={portfolio.id}
                portfolio={portfolio}
                variant="row"
                onDelete={() => {}}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
