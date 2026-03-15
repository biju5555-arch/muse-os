import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { borderRadius, spacing } from '../../theme/spacing';

const CATEGORY_ICONS: Record<string, string> = {
  heroes: '⚔',
  creation_myths: '🌍',
  pantheon: '⚡',
  cosmic_cycles: '🔄',
  eschatology: '🔥',
  mystical: '✨',
  ethics: '⚖',
  floods: '🌊',
  hero_journey: '🗺',
  afterlife: '☁',
  axial_age: '📜',
  absolute: '∞',
  philosophy: '🤔',
  neoplatonism: '🔗',
  master_index: '🧵',
};

interface CategoryTileProps {
  categoryKey: string;
  label: string;
  count: number;
  onPress: () => void;
}

export default function CategoryTile({ categoryKey, label, count, onPress }: CategoryTileProps) {
  return (
    <TouchableOpacity style={styles.tile} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.icon}>{CATEGORY_ICONS[categoryKey] || '📖'}</Text>
      <Text style={styles.label} numberOfLines={2}>{label}</Text>
      <Text style={styles.count}>{count} items</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tile: {
    backgroundColor: colors.bgSecondary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
    flex: 1,
    minWidth: 140,
  },
  icon: {
    fontSize: 28,
    marginBottom: spacing.sm,
  },
  label: {
    ...typography.label,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  count: {
    ...typography.caption,
    color: colors.museAmber,
    fontWeight: '600',
  },
});
