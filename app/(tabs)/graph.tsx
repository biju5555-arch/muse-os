import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { colors } from '../../src/theme/colors';
import { typography } from '../../src/theme/typography';
import { borderRadius, spacing } from '../../src/theme/spacing';
import TextInput from '../../src/components/ui/TextInput';
import Button from '../../src/components/ui/Button';
import LoadingSpinner from '../../src/components/ui/LoadingSpinner';
import ErrorMessage from '../../src/components/ui/ErrorMessage';
import Card from '../../src/components/ui/Card';
import { useGraphQuery, useGraphEquivalents } from '../../src/api/graph';

function ConfidenceBadge({ confidence }: { confidence?: number }) {
  if (confidence == null) return null;
  const pct = Math.round(confidence * 100);
  let badgeColor: string = colors.green;
  if (pct < 50) badgeColor = colors.red;
  else if (pct < 75) badgeColor = colors.gold;

  return (
    <View style={[styles.badge, { backgroundColor: badgeColor + '20' }]}>
      <Text style={[styles.badgeText, { color: badgeColor }]}>{pct}%</Text>
    </View>
  );
}

export default function GraphScreen() {
  const [concept, setConcept] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [mode, setMode] = useState<'query' | 'equivalents'>('query');

  const queryResult = useGraphQuery(mode === 'query' ? searchTerm : '');
  const equivResult = useGraphEquivalents(mode === 'equivalents' ? searchTerm : '');
  const result = mode === 'query' ? queryResult : equivResult;

  const handleSearch = () => {
    if (!concept.trim()) return;
    setSearchTerm(concept.trim());
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={100}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Knowledge Graph</Text>

        <View style={styles.modeRow}>
          <Button
            title="Concept Search"
            onPress={() => setMode('query')}
            variant={mode === 'query' ? 'primary' : 'outline'}
            size="sm"
          />
          <Button
            title="Equivalents"
            onPress={() => setMode('equivalents')}
            variant={mode === 'equivalents' ? 'primary' : 'outline'}
            size="sm"
          />
        </View>

        <View style={styles.searchRow}>
          <TextInput
            value={concept}
            onChangeText={setConcept}
            placeholder={mode === 'query' ? 'Search for a concept...' : 'Find modern equivalents...'}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            containerStyle={styles.searchInput}
          />
          <Button title="Search" onPress={handleSearch} disabled={!concept.trim()} />
        </View>

        {result.isLoading && <LoadingSpinner message="Querying knowledge graph..." />}
        {result.error && <ErrorMessage message={result.error.message} onRetry={handleSearch} />}

        {result.data?.results?.map((item, i) => (
          <Card key={i} borderColor={colors.musePurple} style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Text style={styles.resultTitle}>
                {item.concept || String((item as Record<string, unknown>).name || '') || `Result ${i + 1}`}
              </Text>
              <ConfidenceBadge confidence={item.confidence} />
            </View>
            {item.tradition && (
              <Text style={styles.resultTradition}>{item.tradition}</Text>
            )}
            {item.type && (
              <Text style={styles.resultType}>{item.type}</Text>
            )}
            {item.description && (
              <Text style={styles.resultDesc}>{item.description}</Text>
            )}
          </Card>
        ))}

        {searchTerm && !result.isLoading && !result.data?.results?.length && (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No results found for "{searchTerm}"</Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  scroll: { flex: 1 },
  content: {
    padding: spacing.lg,
    paddingBottom: 40,
  },
  title: {
    ...typography.h1,
    color: colors.magenta,
    marginBottom: spacing.lg,
  },
  modeRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  searchRow: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-end',
    marginBottom: spacing.lg,
  },
  searchInput: { flex: 1 },
  resultCard: {
    marginBottom: spacing.md,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    flex: 1,
  },
  resultTradition: {
    ...typography.bodySmall,
    color: colors.museAmber,
    marginTop: spacing.xs,
  },
  resultType: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  resultDesc: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  empty: {
    alignItems: 'center',
    padding: spacing.xxl,
  },
  emptyText: {
    ...typography.body,
    color: colors.textMuted,
  },
});
