import { useQuery } from '@tanstack/react-query';
import { api } from './client';
import type { StatusResponse } from './types';

export function useStatus() {
  return useQuery<StatusResponse>({
    queryKey: ['status'],
    queryFn: async () => {
      const { data } = await api.get<StatusResponse>('/api/status');
      return data;
    },
  });
}

export function usePing() {
  return useQuery<{ status: string }>({
    queryKey: ['ping'],
    queryFn: async () => {
      const { data } = await api.get<{ status: string }>('/api/ping');
      return data;
    },
    retry: 1,
    staleTime: 10000,
  });
}
