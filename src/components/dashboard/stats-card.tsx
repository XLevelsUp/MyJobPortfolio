import type { ElementType } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: ElementType;
  iconBg: string;
  iconColor: string;
  isLoading: boolean;
}

export function StatsCard({
  title,
  value,
  icon: Icon,
  iconBg,
  iconColor,
  isLoading,
}: StatsCardProps) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white shadow-sm p-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          {isLoading ? (
            <Skeleton className="h-9 w-16" />
          ) : (
            <p className="text-3xl font-bold text-slate-900">{value}</p>
          )}
        </div>
        <div
          className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0',
            iconBg,
          )}
        >
          <Icon className={cn('w-6 h-6', iconColor)} />
        </div>
      </div>
    </div>
  );
}
