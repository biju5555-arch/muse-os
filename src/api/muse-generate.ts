import { useMutation } from '@tanstack/react-query';
import { api } from './client';
import type {
  InspireRequest,
  CharacterForgeRequest,
  WorldBuildRequest,
  StoryArchitectRequest,
  BlendRequest,
  StorySeed,
  CharacterProfile,
  WorldDescription,
  StoryOutline,
  BlendResult,
} from './types';

export function useInspire() {
  return useMutation<{ seeds: StorySeed[] }, Error, InspireRequest>({
    mutationFn: async (req) => {
      const { data } = await api.post('/api/muse/inspire', req);
      return data;
    },
  });
}

export function useCharacterForge() {
  return useMutation<CharacterProfile, Error, CharacterForgeRequest>({
    mutationFn: async (req) => {
      const { data } = await api.post('/api/muse/character/forge', req);
      return data;
    },
  });
}

export function useWorldBuild() {
  return useMutation<WorldDescription, Error, WorldBuildRequest>({
    mutationFn: async (req) => {
      const { data } = await api.post('/api/muse/world/build', req);
      return data;
    },
  });
}

export function useStoryArchitect() {
  return useMutation<StoryOutline, Error, StoryArchitectRequest>({
    mutationFn: async (req) => {
      const { data } = await api.post('/api/muse/story/architect', req);
      return data;
    },
  });
}

export function useBlend() {
  return useMutation<BlendResult, Error, BlendRequest>({
    mutationFn: async (req) => {
      const { data } = await api.post('/api/muse/blend', req);
      return data;
    },
  });
}
