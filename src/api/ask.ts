import { useMutation } from '@tanstack/react-query';
import { api } from './client';
import type { AskRequest, AskResponse } from './types';

export function useAsk() {
  return useMutation<AskResponse, Error, AskRequest>({
    mutationFn: async (req) => {
      const { data } = await api.post<AskResponse>('/api/ask', req);
      return data;
    },
  });
}
