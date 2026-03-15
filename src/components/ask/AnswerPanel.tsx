import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Markdown from 'react-native-markdown-display';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { borderRadius, spacing } from '../../theme/spacing';

interface AnswerPanelProps {
  title: string;
  content: string;
  color: string;
}

export default function AnswerPanel({ title, content, color }: AnswerPanelProps) {
  if (!content) return null;

  return (
    <View style={[styles.panel, { borderLeftColor: color }]}>
      <Text style={[styles.title, { color }]}>{title}</Text>
      <Markdown style={markdownStyles}>{content}</Markdown>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.bgSecondary,
    borderRadius: borderRadius.md,
    borderLeftWidth: 4,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h3,
    marginBottom: spacing.sm,
  },
});

const markdownStyles = {
  body: {
    color: colors.textPrimary,
    fontSize: 15,
    lineHeight: 24,
  },
  strong: {
    color: colors.textPrimary,
    fontWeight: '700' as const,
  },
  em: {
    color: colors.gold,
    fontStyle: 'italic' as const,
  },
  bullet_list: {
    marginLeft: 8,
  },
  ordered_list: {
    marginLeft: 8,
  },
  code_inline: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    color: colors.textPrimary,
    paddingHorizontal: 4,
    borderRadius: 3,
    fontSize: 14,
  },
  paragraph: {
    marginBottom: 8,
  },
};
