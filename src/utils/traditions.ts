import { colors } from '../theme/colors';

/** Map a tradition name string to its theme color. */
export function getTraditionColor(tradition: string): string {
  const t = (tradition || '').toLowerCase();
  if (t.includes('vedic') || t.includes('hindu') || t.includes('indian')) return colors.traditions.vedic;
  if (t.includes('greek')) return colors.traditions.greek;
  if (t.includes('norse') || t.includes('germanic')) return colors.traditions.norse;
  if (t.includes('egypt')) return colors.traditions.egyptian;
  if (t.includes('chinese')) return colors.traditions.chinese;
  if (t.includes('african') || t.includes('mande') || t.includes('yoruba')) return colors.traditions.african;
  if (t.includes('mesopotam') || t.includes('babylon') || t.includes('sumer')) return colors.traditions.mesopotamian;
  if (t.includes('celtic') || t.includes('irish')) return colors.traditions.celtic;
  if (t.includes('buddhis')) return colors.traditions.buddhist;
  if (t.includes('japan')) return colors.traditions.japanese;
  if (t.includes('maya') || t.includes('aztec') || t.includes('meso')) return colors.traditions.mesoamerican;
  if (t.includes('finn')) return colors.traditions.finnish;
  return colors.traditions.vedic; // default
}

/** All available tradition names for pickers. */
export const TRADITION_OPTIONS = [
  'Vedic / Hindu',
  'Greek',
  'Norse',
  'Egyptian',
  'Chinese',
  'African',
  'Mesopotamian',
  'Celtic',
  'Buddhist',
  'Japanese',
  'Mesoamerican',
  'Finnish',
] as const;

/** Truncate text with ellipsis. */
export function truncate(text: string | undefined, maxLen = 200): string {
  if (!text || text.length <= maxLen) return text || '';
  return text.substring(0, maxLen) + '...';
}
