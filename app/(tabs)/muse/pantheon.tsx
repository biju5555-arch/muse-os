import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../../src/theme/colors';
import { typography } from '../../../src/theme/typography';
import { borderRadius, spacing } from '../../../src/theme/spacing';
import { usePantheon } from '../../../src/api/muse';
import LoadingSpinner from '../../../src/components/ui/LoadingSpinner';
import ErrorMessage from '../../../src/components/ui/ErrorMessage';
import type { PantheonEntry } from '../../../src/api/types';

function AccordionCard({ deity }: { deity: PantheonEntry }) {
  const [expanded, setExpanded] = useState(false);
  const domain = deity.domain || 'Unknown';

  return (
    <TouchableOpacity
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.8}
      style={styles.accordionCard}
    >
      <View style={styles.accordionHeader}>
        <Text style={styles.domainText}>{domain}</Text>
        <Text style={styles.chevron}>{expanded ? '▲' : '▼'}</Text>
      </View>
      {expanded && (
        <View style={styles.accordionBody}>
          {Object.entries(deity).map(([key, value]) => {
            if (key === 'domain' || !value) return null;
            return (
              <View key={key} style={styles.deityRow}>
                <Text style={styles.traditionLabel}>{key}</Text>
                <Text style={styles.deityName}>{String(value)}</Text>
              </View>
            );
          })}
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function PantheonScreen() {
  const { data, isLoading, error, refetch } = usePantheon();

  if (isLoading) return <LoadingSpinner message="Loading pantheon..." color={colors.museAmber} />;
  if (error) return <ErrorMessage message={error.message} onRetry={refetch} />;

  const deities = data?.deities ?? [];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>
        Cognate deities across {deities.length} domains
      </Text>
      {deities.map((deity, i) => (
        <AccordionCard key={i} deity={deity} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: 40,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
  accordionCard: {
    backgroundColor: colors.bgSecondary,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  domainText: {
    ...typography.h3,
    color: colors.museAmber,
  },
  chevron: {
    color: colors.textMuted,
    fontSize: 12,
  },
  accordionBody: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  deityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  traditionLabel: {
    ...typography.caption,
    color: colors.textMuted,
    textTransform: 'capitalize',
  },
  deityName: {
    ...typography.body,
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'right',
  },
});
