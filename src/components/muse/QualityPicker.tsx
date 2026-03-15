import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { borderRadius, spacing } from '../../theme/spacing';

interface QualityPickerProps {
  value: 'fast' | 'deep';
  onChange: (value: 'fast' | 'deep') => void;
}

export default function QualityPicker({ value, onChange }: QualityPickerProps) {
  return (
    <View>
      <Text style={styles.label}>Quality</Text>
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => onChange('fast')}
          style={[styles.option, value === 'fast' && styles.optionActive]}
        >
          <Text style={[styles.optionTitle, value === 'fast' && styles.activeText]}>Fast</Text>
          <Text style={styles.optionDesc}>Haiku — quick results</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onChange('deep')}
          style={[styles.option, value === 'deep' && styles.optionActive]}
        >
          <Text style={[styles.optionTitle, value === 'deep' && styles.activeText]}>Deep</Text>
          <Text style={styles.optionDesc}>Sonnet — richer detail</Text>
        </TouchableOpacity>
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
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  option: {
    flex: 1,
    backgroundColor: colors.bgInput,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  optionActive: {
    borderColor: colors.museAmber,
    backgroundColor: colors.museAmber + '15',
  },
  optionTitle: {
    ...typography.label,
    color: colors.textPrimary,
  },
  activeText: {
    color: colors.museAmber,
  },
  optionDesc: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
});
