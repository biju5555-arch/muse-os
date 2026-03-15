/** TypeScript types mirroring Pydantic models from the backend API. */

// ─── Ask ────────────────────────────────────────────────────────────────────

export interface AskRequest {
  question: string;
  save_cards?: boolean;
}

export interface AskResponse {
  shastra: string;
  science: string;
  setu: string;
  usage?: { input_tokens: number; output_tokens: number } | null;
  cards_generated?: number;
}

// ─── Graph ──────────────────────────────────────────────────────────────────

export interface GraphResult {
  concept: string;
  tradition?: string;
  type?: string;
  description?: string;
  confidence?: number;
  [key: string]: unknown;
}

export interface GraphQueryResponse {
  results: GraphResult[];
  concept: string;
}

// ─── Learn ──────────────────────────────────────────────────────────────────

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  source_question: string;
  due_at: string;
  review_count: number;
}

export interface LearnDueResponse {
  cards: Flashcard[];
  count: number;
}

export interface LearnReviewResponse {
  card_id: string;
  due_at: string;
  review_count: number;
}

export interface LearnStats {
  total_cards: number;
  due_now: number;
  reviewed_today: number;
  average_ease?: number;
}

// ─── Muse: Browse ───────────────────────────────────────────────────────────

export interface MuseCategory {
  key: string;
  label: string;
  count: number;
}

export interface Hero {
  name: string;
  tradition: string;
  epithet?: string;
  origin?: string;
  weapon?: string;
  quest?: string;
  companion?: string;
  personality?: string;
  inner_conflict?: string;
  [key: string]: unknown;
}

export interface CreationMyth {
  name: string;
  tradition: string;
  type: string;
  summary?: string;
  [key: string]: unknown;
}

export interface PantheonEntry {
  domain: string;
  [key: string]: unknown;
}

export interface SearchResult {
  text?: string;
  name?: string;
  category?: string;
  tradition?: string;
  score?: number;
  source?: string;
  [key: string]: unknown;
}

// ─── Muse: Generation Requests ──────────────────────────────────────────────

export interface InspireRequest {
  theme: string;
  traditions?: string[];
  mood?: string;
  count?: number;
  quality?: 'fast' | 'deep';
}

export interface CharacterForgeRequest {
  archetype: string;
  traditions?: string[];
  role?: string;
  era?: string;
  traits?: string[];
  quality?: 'fast' | 'deep';
}

export interface WorldBuildRequest {
  creation_type?: string;
  pantheon_traditions?: string[];
  ethics?: string;
  time_system?: string;
  eschatology?: string;
  quality?: 'fast' | 'deep';
}

export interface StoryArchitectRequest {
  premise: string;
  structure?: string;
  hero_type?: string;
  traditions?: string[];
  quality?: 'fast' | 'deep';
}

export interface BlendRequest {
  elements: Array<{ category: string; id: string; tradition: string }>;
  goal?: string;
  quality?: 'fast' | 'deep';
}

// ─── Muse: Generation Responses ─────────────────────────────────────────────

export interface StorySeed {
  title: string;
  premise: string;
  traditions_used: string[];
  key_tension: string;
  opening_line: string;
}

export interface CharacterProfile {
  name: string;
  epithet: string;
  origin: string;
  appearance: string;
  personality: string;
  weapon_or_tool: string;
  companion: string;
  inner_conflict: string;
  quest: string;
  traditions_drawn_from: string[];
}

export interface WorldDescription {
  name: string;
  creation_story: string;
  cosmology: string;
  pantheon_summary: string;
  moral_framework: string;
  time_and_fate: string;
  end_of_world: string;
  traditions_drawn_from: string[];
}

export interface StoryOutline {
  title: string;
  logline: string;
  acts: Array<{ act: string; title: string; events: string[] }>;
  mythological_parallels: string[];
  themes: string[];
}

export interface BlendResult {
  title: string;
  synthesis: string;
  elements_used: string[];
  creative_tensions: string[];
  story_potential: string;
}

// ─── Status ─────────────────────────────────────────────────────────────────

export interface StatusItem {
  component: string;
  status: 'OK' | 'ERROR' | 'NOT SET' | 'EMPTY' | 'OFFLINE';
  detail: string;
}

export interface StatusResponse {
  items: StatusItem[];
}

// ─── Generation History ─────────────────────────────────────────────────────

export interface HistoryEntry {
  type: 'inspire' | 'character' | 'world' | 'story' | 'blend';
  data: unknown;
  timestamp: string;
}
