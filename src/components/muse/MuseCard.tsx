import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { borderRadius, spacing } from '../../theme/spacing';
import { getTraditionColor, truncate } from '../../utils/traditions';
import TraditionTag from './TraditionTag';

interface MuseCardProps {
  title: string;
  tradition?: string;
  description?: string;
  onPress: () => void;
}

export default function MuseCard({ title, tradition, description, onPress }: MuseCardProps) {
  const borderColor = tradition ? getTraditionColor(tradition) : colors.museAmber;

  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: borderColor }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {tradition && <TraditionTag tradition={tradition} />}
      <Text style={styles.title}>{title}</Text>
      {description && (
        <Text style={styles.description}>{truncate(description, 120)}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgSecondary,
    borderRadius: borderRadius.lg,
    borderLeftWidth: 4,
    padding: spacing.lg,
    flex: 1,
    minWidth: 160,
  },
  title: {
    ...typography.h3,
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  description: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    lineHeight: 20,
  },
});
