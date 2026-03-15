import React from 'react';
import { SectionList, View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../src/theme/colors';
import { typography } from '../../../src/theme/typography';
import { borderRadius, spacing } from '../../../src/theme/spacing';
import { useCreationMyths } from '../../../src/api/muse';
import { getTraditionColor } from '../../../src/utils/traditions';
import LoadingSpinner from '../../../src/components/ui/LoadingSpinner';
import ErrorMessage from '../../../src/components/ui/ErrorMessage';
import TraditionTag from '../../../src/components/muse/TraditionTag';
import type { CreationMyth } from '../../../src/api/types';

export default function CreationMythsScreen() {
  const { data, isLoading, error, refetch } = useCreationMyths();

  if (isLoading) return <LoadingSpinner message="Loading myths..." color={colors.museAmber} />;
  if (error) return <ErrorMessage message={error.message} onRetry={refetch} />;

  const myths = data?.myths ?? [];
  // Group by type
  const grouped = myths.reduce<Record<string, CreationMyth[]>>((acc, myth) => {
    const type = myth.type || 'Other';
    if (!acc[type]) acc[type] = [];
    acc[type].push(myth);
    return acc;
  }, {});

  const sections = Object.entries(grouped).map(([type, items]) => ({
    title: type,
    data: items,
  }));

  return (
    <SectionList
      style={styles.container}
      contentContainerStyle={styles.content}
      sections={sections}
      keyExtractor={(item, index) => item.name + index}
      renderSectionHeader={({ section }) => (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <Text style={styles.sectionCount}>{section.data.length}</Text>
        </View>
      )}
      renderItem={({ item }) => (
        <View style={[styles.mythCard, { borderLeftColor: getTraditionColor(item.tradition) }]}>
          <TraditionTag tradition={item.tradition} />
          <Text style={styles.mythName}>{item.name}</Text>
          {item.summary && <Text style={styles.mythSummary}>{item.summary}</Text>}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  content: {
    padding: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.bgPrimary,
    paddingVertical: spacing.sm,
    marginTop: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.musePurple,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionCount: {
    ...typography.caption,
    color: colors.textMuted,
  },
  mythCard: {
    backgroundColor: colors.bgSecondary,
    borderRadius: borderRadius.md,
    borderLeftWidth: 4,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  mythName: {
    ...typography.h3,
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  mythSummary: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    lineHeight: 20,
  },
});
