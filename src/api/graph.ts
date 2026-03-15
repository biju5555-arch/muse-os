import { useQuery } from '@tanstack/react-query';
import { api } from './client';
import type { GraphQueryResponse } from './types';

export function useGraphQuery(concept: string) {
  return useQuery<GraphQueryResponse>({
    queryKey: ['graph', 'query', concept],
    queryFn: async () => {
      const { data } = await api.get<GraphQueryResponse>('/api/graph/query', {
        params: { concept },
      });
      return data;
    },
    enabled: concept.length > 0,
  });
}

export function useGraphEquivalents(concept: string) {
  return useQuery<GraphQueryResponse>({
    queryKey: ['graph', 'equivalents', concept],
    queryFn: async () => {
      const { data } = await api.get<GraphQueryResponse>('/api/graph/equivalents', {
        params: { concept },
      });
      return data;
    },
    enabled: concept.length > 0,
  });
}
