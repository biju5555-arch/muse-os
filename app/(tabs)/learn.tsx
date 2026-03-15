import React, { useState, useCallback } from 'react';
import { ScrollView, View, Text, StyleSheet, RefreshControl } from 'react-native';
import { colors } from '../../src/theme/colors';
import { typography } from '../../src/theme/typography';
import { borderRadius, spacing } from '../../src/theme/spacing';
import { useDueCards, useLearnStats, useReviewCard } from '../../src/api/learn';
import LoadingSpinner from '../../src/components/ui/LoadingSpinner';
import ErrorMessage from '../../src/components/ui/ErrorMessage';
import FlashcardView from '../../src/components/learn/FlashcardView';

function StatCard({ value, label, color }: { value: string | number; label: string; color?: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={[styles.statValue, color ? { color } : undefined]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function LearnScreen() {
  const [cardIndex, setCardIndex] = useState(0);
  const { data: stats, refetch: refetchStats } = useLearnStats();
  const { data: dueData, isLoading, error, refetch: refetchDue, isRefetching } = useDueCards();
  const reviewCard = useReviewCard();

  const cards = dueData?.cards ?? [];
  const currentCard = cards[cardIndex];

  const handleRate = useCallback((rating: number) => {
    if (!currentCard) return;
    reviewCard.mutate(
      { card_id: currentCard.id, rating },
      {
        onSuccess: () => {
          if (cardIndex < cards.length - 1) {
            setCardIndex((i) => i + 1);
          } else {
            refetchDue();
            refetchStats();
            setCardIndex(0);
          }
        },
      },
    );
  }, [currentCard, cardIndex, cards.length, reviewCard, refetchDue, refetchStats]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={() => { refetchDue(); refetchStats(); setCardIndex(0); }}
          tintColor={colors.magenta}
        />
      }
    >
      <View style={styles.statsGrid}>
        <StatCard value={stats?.total_cards ?? '—'} label="Total Cards" />
        <StatCard value={stats?.due_now ?? '—'} label="Due Now" color={colors.magenta} />
        <StatCard value={stats?.reviewed_today ?? '—'} label="Reviewed Today" color={colors.green} />
        <StatCard
          value={stats?.average_ease ? `${(stats.average_ease * 100).toFixed(0)}%` : '—'}
          label="Avg Ease"
        />
      </View>

      {isLoading && <LoadingSpinner message="Loading flashcards..." />}
      {error && <ErrorMessage message={error.message} onRetry={refetchDue} />}

      {!isLoading && cards.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>All caught up!</Text>
          <Text style={styles.emptyText}>No cards due for review. Ask questions to generate more.</Text>
        </View>
      )}

      {currentCard && (
        <FlashcardView
          card={currentCard}
          onRate={handleRate}
          progress={`Card ${cardIndex + 1} of ${cards.length}`}
        />
      )}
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  statCard: {
    backgroundColor: colors.bgSecondary,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    alignItems: 'center',
    flex: 1,
    minWidth: 140,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.magenta,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  empty: {
    alignItems: 'center',
    padding: spacing.xxl,
  },
  emptyTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptyText: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
