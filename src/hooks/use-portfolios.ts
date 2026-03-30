'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { CreatePortfolioInput } from '@/lib/validations/portfolio';

export type PortfolioListItem = {
  id: string;
  title: string;
  slug: string;
  status: string;
  templateId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};

type CreatedPortfolio = {
  id: string;
  title: string;
  slug: string;
  status: string;
};

async function fetchPortfolios(): Promise<PortfolioListItem[]> {
  const res = await fetch('/api/portfolio');
  if (!res.ok) {
    const json = (await res.json()) as { error?: { message?: string } };
    throw new Error(json.error?.message ?? 'Failed to load portfolios');
  }
  const json = (await res.json()) as { data: PortfolioListItem[] };
  return json.data;
}

export function usePortfolios() {
  const { data, isPending, error } = useQuery({
    queryKey: ['portfolios'],
    queryFn: fetchPortfolios,
  });
  return {
    portfolios: data ?? [],
    isLoading: isPending,
    error,
  };
}

export function useDeletePortfolio() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const res = await fetch(`/api/portfolio/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const json = (await res.json()) as { error?: { message?: string } };
        throw new Error(json.error?.message ?? 'Failed to delete portfolio');
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolios'] });
      toast.success('Portfolio deleted');
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

export function useCreatePortfolio() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreatePortfolioInput): Promise<CreatedPortfolio> => {
      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = (await res.json()) as { error?: { message?: string } };
        throw new Error(json.error?.message ?? 'Failed to create portfolio');
      }
      const json = (await res.json()) as { data: CreatedPortfolio };
      return json.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolios'] });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
