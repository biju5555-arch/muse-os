import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { borderRadius, spacing } from '../../theme/spacing';
import { TRADITION_OPTIONS, getTraditionColor } from '../../utils/traditions';

interface TraditionPickerProps {
  selected: string[];
  onChange: (traditions: string[]) => void;
  label?: string;
}

export default function TraditionPicker({ selected, onChange, label }: TraditionPickerProps) {
  const toggle = (tradition: string) => {
    if (selected.includes(tradition)) {
      onChange(selected.filter((t) => t !== tradition));
    } else {
      onChange([...selected, tradition]);
    }
  };

  return (
    <View>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.grid}>
        {TRADITION_OPTIONS.map((t) => {
          const isSelected = selected.includes(t);
          const color = getTraditionColor(t);
          return (
            <TouchableOpacity
              key={t}
              onPress={() => toggle(t)}
              style={[
                styles.chip,
                isSelected && { backgroundColor: color + '30', borderColor: color },
              ]}
            >
              <Text style={[styles.chipText, isSelected && { color }]}>{t}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    ...typography.label,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  chipText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
});
