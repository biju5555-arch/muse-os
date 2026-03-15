/** Muse OS color system — translated from CSS custom properties. */

export const colors = {
  // Base backgrounds
  bgPrimary: '#1a1a2e',
  bgSecondary: '#16213e',
  bgCard: '#0f3460',
  bgInput: '#1e2a4a',

  // Text
  textPrimary: '#e0e0e0',
  textSecondary: '#a0a0b0',
  textMuted: '#707080',

  // Core accent colors
  gold: '#FFD700',      // Shastra
  blue: '#1E90FF',      // Science
  green: '#00CD66',     // Setu
  magenta: '#FF69B4',   // Primary accent / tab active
  red: '#FF4444',

  // Muse accent colors
  museAmber: '#F59E0B',
  musePurple: '#A855F7',
  museRose: '#F43F5E',
  museTeal: '#14B8A6',
  museGold: '#FFD700',
  museBlue: '#3B82F6',
  museGreen: '#10B981',
  museIndigo: '#6366F1',

  // Tradition-specific colors
  traditions: {
    vedic: '#FFD700',
    greek: '#3B82F6',
    norse: '#14B8A6',
    egyptian: '#F59E0B',
    chinese: '#F43F5E',
    african: '#10B981',
    mesopotamian: '#A855F7',
    celtic: '#6366F1',
    buddhist: '#F97316',
    japanese: '#EC4899',
    mesoamerican: '#EF4444',
    finnish: '#06B6D4',
  } as Record<string, string>,

  // Status
  statusOk: '#00CD66',
  statusError: '#FF4444',
  statusWarn: '#FFD700',

  // Borders
  border: '#333333',
  borderLight: 'rgba(255,255,255,0.05)',
  borderFocus: '#FF69B4',

  // Overlays
  overlay: 'rgba(0,0,0,0.3)',
} as const;

export type ColorName = keyof typeof colors;
