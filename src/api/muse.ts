import { useQuery } from '@tanstack/react-query';
import { api } from './client';
import type { Hero, MuseCategory, CreationMyth, PantheonEntry } from './types';

export function useMuseCategories() {
  return useQuery<{ categories: MuseCategory[] }>({
    queryKey: ['muse', 'categories'],
    queryFn: async () => {
      const { data } = await api.get('/api/muse/categories');
      return data;
    },
  });
}

export function useHeroes(tradition?: string) {
  return useQuery<{ heroes: Hero[]; count: number }>({
    queryKey: ['muse', 'heroes', tradition],
    queryFn: async () => {
      const { data } = await api.get('/api/muse/heroes', {
        params: tradition ? { tradition } : undefined,
      });
      return data;
    },
  });
}

export function useHero(name: string) {
  return useQuery<{ hero: Hero }>({
    queryKey: ['muse', 'hero', name],
    queryFn: async () => {
      const { data } = await api.get(`/api/muse/heroes/${encodeURIComponent(name)}`);
      return data;
    },
    enabled: name.length > 0,
  });
}

export function useCreationMyths(type?: string) {
  return useQuery<{ myths: CreationMyth[]; count: number }>({
    queryKey: ['muse', 'creation-myths', type],
    queryFn: async () => {
      const { data } = await api.get('/api/muse/creation-myths', {
        params: type ? { type } : undefined,
      });
      return data;
    },
  });
}

export function useCreationMythTypes() {
  return useQuery<{ types: Array<{ type: string; description: string }> }>({
    queryKey: ['muse', 'creation-myth-types'],
    queryFn: async () => {
      const { data } = await api.get('/api/muse/creation-myths/types');
      return data;
    },
  });
}

export function usePantheon() {
  return useQuery<{ deities: PantheonEntry[]; count: number }>({
    queryKey: ['muse', 'pantheon'],
    queryFn: async () => {
      const { data } = await api.get('/api/muse/pantheon');
      return data;
    },
  });
}

export function useMuseSearch(query: string, category?: string, tradition?: string) {
  return useQuery({
    queryKey: ['muse', 'search', query, category, tradition],
    queryFn: async () => {
      const { data } = await api.get('/api/muse/search', {
        params: { q: query, category, tradition },
      });
      return data;
    },
    enabled: query.length >= 2,
  });
}
