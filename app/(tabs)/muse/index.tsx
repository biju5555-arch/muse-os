import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../../src/theme/colors';
import { typography } from '../../../src/theme/typography';
import { borderRadius, spacing } from '../../../src/theme/spacing';
import { useMuseCategories } from '../../../src/api/muse';
import { useInspire } from '../../../src/api/muse-generate';
import TextInput from '../../../src/components/ui/TextInput';
import Button from '../../../src/components/ui/Button';
import LoadingSpinner from '../../../src/components/ui/LoadingSpinner';
import ErrorMessage from '../../../src/components/ui/ErrorMessage';
import CategoryTile from '../../../src/components/muse/CategoryTile';
import type { MuseCategory } from '../../../src/api/types';

const BROWSE_ROUTES: Record<string, string> = {
  heroes: '/(tabs)/muse/heroes',
  creation_myths: '/(tabs)/muse/creation-myths',
  pantheon: '/(tabs)/muse/pantheon',
};

const TOOL_ROUTES: Record<string, { label: string; route: string }> = {
  world_builder: { label: 'World Builder', route: '/(tabs)/muse/world-builder' },
  character_forge: { label: 'Character Forge', route: '/(tabs)/muse/character-forge' },
  story_seeds: { label: 'Story Seeds', route: '/(tabs)/muse/story-seeds' },
  story_architect: { label: 'Story Architect', route: '/(tabs)/muse/story-architect' },
};

export default function MuseDashboard() {
  const router = useRouter();
  const { data, isLoading, error, refetch, isRefetching } = useMuseCategories();
  const inspire = useInspire();
  const [theme, setTheme] = useState('');

  const handleQuickInspire = () => {
    if (!theme.trim()) return;
    inspire.mutate({ theme: theme.trim(), count: 3, quality: 'fast' });
  };

  const handleCategoryPress = (cat: MuseCategory) => {
    const route = BROWSE_ROUTES[cat.key];
    if (route) {
      router.push(route as any);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={colors.museAmber} />
      }
    >
      {/* Quick Inspire */}
      <View style={styles.inspireBox}>
        <Text style={styles.inspireTitle}>Quick Inspire</Text>
        <View style={styles.inspireRow}>
          <TextInput
            value={theme}
            onChangeText={setTheme}
            placeholder="Enter a theme... (e.g. 'divine twins')"
            onSubmitEditing={handleQuickInspire}
            containerStyle={styles.inspireInput}
          />
          <Button
            title="Inspire"
            onPress={handleQuickInspire}
            variant="muse"
            loading={inspire.isPending}
            disabled={!theme.trim()}
          />
        </View>
        {inspire.error && <ErrorMessage message={inspire.error.message} />}
        {inspire.data?.seeds?.map((seed, i) => (
          <View key={i} style={styles.seedCard}>
            <Text style={styles.seedTitle}>{seed.title}</Text>
            <Text style={styles.seedPremise}>{seed.premise}</Text>
            <Text style={styles.seedOpening}>{seed.opening_line}</Text>
            <View style={styles.seedTags}>
              {seed.traditions_used?.map((t) => (
                <Text key={t} style={styles.seedTag}>{t}</Text>
              ))}
            </View>
          </View>
        ))}
      </View>

      {/* Creative Tools */}
      <Text style={styles.sectionTitle}>Creative Tools</Text>
      <View style={styles.toolsGrid}>
        {Object.entries(TOOL_ROUTES).map(([key, { label, route }]) => (
          <CategoryTile
            key={key}
            categoryKey={key}
            label={label}
            count={0}
            onPress={() => router.push(route as any)}
          />
        ))}
      </View>

      {/* Browse Categories */}
      <Text style={styles.sectionTitle}>Browse Corpus</Text>
      {isLoading && <LoadingSpinner message="Loading categories..." color={colors.museAmber} />}
      {error && <ErrorMessage message={error.message} onRetry={refetch} />}
      <View style={styles.categoryGrid}>
        {data?.categories?.map((cat) => (
          <CategoryTile
            key={cat.key}
            categoryKey={cat.key}
            label={cat.label}
            count={cat.count}
            onPress={() => handleCategoryPress(cat)}
          />
        ))}
      </View>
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
  inspireBox: {
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.museAmber + '33',
    backgroundColor: colors.museAmber + '08',
  },
  inspireTitle: {
    ...typography.h2,
    color: colors.museAmber,
    marginBottom: spacing.md,
  },
  inspireRow: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-end',
  },
  inspireInput: { flex: 1 },
  seedCard: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: borderRadius.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.museAmber,
    padding: spacing.lg,
    marginTop: spacing.md,
  },
  seedTitle: {
    ...typography.h3,
    color: colors.museAmber,
    marginBottom: spacing.xs,
  },
  seedPremise: {
    ...typography.body,
    color: colors.textPrimary,
  },
  seedOpening: {
    ...typography.body,
    color: colors.museTeal,
    fontStyle: 'italic',
    marginTop: spacing.sm,
  },
  seedTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  seedTag: {
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: colors.musePurple + '25',
    color: colors.musePurple,
    overflow: 'hidden',
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },
  toolsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
});
