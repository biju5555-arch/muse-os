import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../../src/theme/colors';
import { typography } from '../../../src/theme/typography';
import { spacing } from '../../../src/theme/spacing';
import { useHeroes } from '../../../src/api/muse';
import LoadingSpinner from '../../../src/components/ui/LoadingSpinner';
import ErrorMessage from '../../../src/components/ui/ErrorMessage';
import MuseCard from '../../../src/components/muse/MuseCard';
import type { Hero } from '../../../src/api/types';

export default function HeroesScreen() {
  const router = useRouter();
  const { data, isLoading, error, refetch } = useHeroes();

  if (isLoading) return <LoadingSpinner message="Loading heroes..." color={colors.museAmber} />;
  if (error) return <ErrorMessage message={error.message} onRetry={refetch} />;

  const heroes = data?.heroes ?? [];

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={heroes}
      numColumns={2}
      columnWrapperStyle={styles.row}
      keyExtractor={(item) => item.name}
      renderItem={({ item }) => (
        <MuseCard
          title={item.name}
          tradition={item.tradition}
          description={item.epithet || item.origin}
          onPress={() => router.push({
            pathname: '/(tabs)/muse/hero-detail',
            params: { name: item.name },
          } as any)}
        />
      )}
      ListHeaderComponent={
        <Text style={styles.count}>{heroes.length} heroes across traditions</Text>
      }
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
  row: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  count: {
    ...typography.bodySmall,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
});
