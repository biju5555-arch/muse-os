import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';
import { borderRadius, spacing } from '../../theme/spacing';

interface CardProps {
  children: React.ReactNode;
  borderColor?: string;
  style?: ViewStyle;
}

export default function Card({ children, borderColor, style }: CardProps) {
  return (
    <View
      style={[
        styles.card,
        borderColor ? { borderLeftWidth: 4, borderLeftColor: borderColor } : undefined,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgSecondary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
});
