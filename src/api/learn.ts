import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from './client';
import type { LearnDueResponse, LearnReviewResponse, LearnStats } from './types';

export function useDueCards(limit = 20) {
  return useQuery<LearnDueResponse>({
    queryKey: ['learn', 'due', limit],
    queryFn: async () => {
      const { data } = await api.get<LearnDueResponse>('/api/learn/due', {
        params: { limit },
      });
      return data;
    },
  });
}

export function useLearnStats() {
  return useQuery<LearnStats>({
    queryKey: ['learn', 'stats'],
    queryFn: async () => {
      const { data } = await api.get<LearnStats>('/api/learn/stats');
      return data;
    },
  });
}

export function useReviewCard() {
  const queryClient = useQueryClient();
  return useMutation<LearnReviewResponse, Error, { card_id: string; rating: number }>({
    mutationFn: async (req) => {
      const { data } = await api.post<LearnReviewResponse>('/api/learn/review', req);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['learn'] });
    },
  });
}
