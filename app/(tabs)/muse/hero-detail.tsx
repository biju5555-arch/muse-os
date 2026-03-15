import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { colors } from '../../../src/theme/colors';
import { typography } from '../../../src/theme/typography';
import { borderRadius, spacing } from '../../../src/theme/spacing';
import { useHero } from '../../../src/api/muse';
import { getTraditionColor } from '../../../src/utils/traditions';
import LoadingSpinner from '../../../src/components/ui/LoadingSpinner';
import ErrorMessage from '../../../src/components/ui/ErrorMessage';
import TraditionTag from '../../../src/components/muse/TraditionTag';

export default function HeroDetailScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const { data, isLoading, error, refetch } = useHero(name || '');

  if (isLoading) return <LoadingSpinner message="Loading hero..." color={colors.museAmber} />;
  if (error) return <ErrorMessage message={error.message} onRetry={refetch} />;
  if (!data?.hero) return <ErrorMessage message="Hero not found" />;

  const hero = data.hero;
  const borderColor = getTraditionColor(hero.tradition);

  return (
    <>
      <Stack.Screen options={{ title: hero.name }} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.name}>{hero.name}</Text>
        <TraditionTag tradition={hero.tradition} />

        {hero.epithet && <HeroSection title="Epithet" content={hero.epithet} />}
        {hero.origin && <HeroSection title="Origin" content={hero.origin} />}
        {hero.personality && <HeroSection title="Personality" content={hero.personality} />}
        {hero.weapon && <HeroSection title="Weapon" content={hero.weapon} />}
        {hero.quest && <HeroSection title="Quest" content={hero.quest} />}
        {hero.companion && <HeroSection title="Companion" content={hero.companion} />}
        {hero.inner_conflict && <HeroSection title="Inner Conflict" content={hero.inner_conflict} />}

        {/* Render any additional fields */}
        {Object.entries(hero).map(([key, value]) => {
          if (['name', 'tradition', 'epithet', 'origin', 'personality', 'weapon', 'quest', 'companion', 'inner_conflict'].includes(key)) return null;
          if (!value || typeof value !== 'string') return null;
          return <HeroSection key={key} title={key.replace(/_/g, ' ')} content={value} />;
        })}
      </ScrollView>
    </>
  );
}

function HeroSection({ title, content }: { title: string; content: string }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionContent}>{content}</Text>
    </View>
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
    maxWidth: 800,
  },
  name: {
    ...typography.h1,
    color: colors.museAmber,
    fontSize: 26,
    marginBottom: spacing.sm,
  },
  section: {
    marginTop: spacing.lg,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.musePurple,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  sectionContent: {
    ...typography.body,
    color: colors.textPrimary,
    lineHeight: 28,
  },
});
