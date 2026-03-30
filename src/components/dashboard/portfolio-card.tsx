'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Pencil, Eye, Trash2, Copy, Check, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn, timeAgo } from '@/lib/utils';
import { DeleteDialog } from './delete-dialog';
import { useDeletePortfolio, type PortfolioListItem } from '@/hooks/use-portfolios';

interface PortfolioCardProps {
  portfolio: PortfolioListItem & { viewCount?: number };
  onDelete: (id: string) => void;
  variant: 'row' | 'grid';
}

export function PortfolioCard({ portfolio, onDelete, variant }: PortfolioCardProps) {
  const router = useRouter();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const deleteMutation = useDeletePortfolio();

  function handleEdit() {
    router.push(`/dashboard/portfolio/${portfolio.id}`);
  }

  function handlePreview() {
    window.open(`/portfolio/${portfolio.slug}`, '_blank');
  }

  async function handleCopy() {
    const base = process.env.NEXT_PUBLIC_APP_URL ?? '';
    await navigator.clipboard.writeText(`${base}/portfolio/${portfolio.slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleConfirmDelete() {
    deleteMutation.mutate(portfolio.id, {
      onSuccess: () => {
        setDeleteOpen(false);
        onDelete(portfolio.id);
      },
    });
  }

  const statusBadge =
    portfolio.status === 'published' ? (
      <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100 border">
        Published
      </Badge>
    ) : (
      <Badge variant="secondary">Draft</Badge>
    );

  const templateBadge = (
    <Badge variant="outline" className="text-xs capitalize">
      {portfolio.templateId}
    </Badge>
  );

  const actionButtons = (
    <div className="flex items-center gap-0.5">
      <Button
        variant="ghost"
        size="icon"
        onClick={handleEdit}
        title="Edit"
        className="h-8 w-8"
      >
        <Pencil className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={handlePreview}
        title="Preview"
        className="h-8 w-8"
      >
        <Eye className="h-4 w-4" />
      </Button>
      {variant === 'grid' && portfolio.status === 'published' && (
        <Button
          variant="ghost"
          size="icon"
          onClick={handleCopy}
          title="Copy link"
          className="h-8 w-8"
        >
          {copied ? (
            <Check className="h-4 w-4 text-emerald-500" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </Button>
      )}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setDeleteOpen(true)}
        title="Delete"
        className={cn('h-8 w-8 hover:text-red-500 hover:bg-red-50')}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );

  return (
    <>
      {variant === 'row' ? (
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-sm hover:shadow-md transition-shadow duration-150">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="min-w-0">
              <p className="font-semibold text-slate-900 truncate">{portfolio.title}</p>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                {statusBadge}
                {templateBadge}
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {timeAgo(portfolio.updatedAt)}
                </span>
              </div>
            </div>
          </div>
          <div className="flex-shrink-0 ml-2">{actionButtons}</div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow duration-150 p-5 flex flex-col gap-4">
          <div>
            <p className="font-semibold text-slate-900 text-lg leading-tight">
              {portfolio.title}
            </p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              {statusBadge}
              {templateBadge}
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <Eye className="h-4 w-4" />
              {portfolio.viewCount ?? 0} views
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {timeAgo(portfolio.updatedAt)}
            </span>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            {actionButtons}
          </div>
        </div>
      )}

      <DeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={handleConfirmDelete}
        isDeleting={deleteMutation.isPending}
        title="Delete Portfolio?"
        description="This action cannot be undone. The portfolio and all its data will be permanently deleted."
      />
    </>
  );
}
