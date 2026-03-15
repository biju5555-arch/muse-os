import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { colors } from '../../../src/theme/colors';
import { typography } from '../../../src/theme/typography';
import { borderRadius, spacing } from '../../../src/theme/spacing';
import TextInput from '../../../src/components/ui/TextInput';
import Select from '../../../src/components/ui/Select';
import Button from '../../../src/components/ui/Button';
import LoadingSpinner from '../../../src/components/ui/LoadingSpinner';
import ErrorMessage from '../../../src/components/ui/ErrorMessage';
import TraditionPicker from '../../../src/components/muse/TraditionPicker';
import QualityPicker from '../../../src/components/muse/QualityPicker';
import { useInspire } from '../../../src/api/muse-generate';
import { useHistoryStore } from '../../../src/stores/generationHistory';
import type { InspireRequest } from '../../../src/api/types';

const MOOD_OPTIONS = [
  { label: 'Epic', value: 'epic' },
  { label: 'Tragic', value: 'tragic' },
  { label: 'Whimsical', value: 'whimsical' },
  { label: 'Dark', value: 'dark' },
  { label: 'Hopeful', value: 'hopeful' },
];

export default function StorySeedsScreen() {
  const inspire = useInspire();
  const addEntry = useHistoryStore((s) => s.addEntry);
  const [form, setForm] = useState<InspireRequest>({
    theme: '',
    traditions: [],
    mood: 'epic',
    count: 3,
    quality: 'fast',
  });

  const handleGenerate = () => {
    if (!form.theme.trim()) return;
    inspire.mutate(form, {
      onSuccess: (data) => addEntry('inspire', data),
    });
  };

  const handleCopy = async (seedIndex: number) => {
    const seed = inspire.data?.seeds?.[seedIndex];
    if (!seed) return;
    const text = `# ${seed.title}\n\n${seed.premise}\n\nKey Tension: ${seed.key_tension}\n\n"${seed.opening_line}"`;
    await Clipboard.setStringAsync(text);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.form}>
        <TextInput
          label="Theme"
          value={form.theme}
          onChangeText={(v) => setForm({ ...form, theme: v })}
          placeholder="e.g. divine twins, underworld journey..."
        />
        <TraditionPicker
          label="Traditions"
          selected={form.traditions || []}
          onChange={(t) => setForm({ ...form, traditions: t })}
        />
        <Select
          label="Mood"
          options={MOOD_OPTIONS}
          value={form.mood || ''}
          onChange={(v) => setForm({ ...form, mood: v })}
        />
        <QualityPicker
          value={form.quality || 'fast'}
          onChange={(v) => setForm({ ...form, quality: v })}
        />
        <Button
          title="Generate Seeds"
          onPress={handleGenerate}
          variant="muse"
          loading={inspire.isPending}
          disabled={!form.theme.trim()}
        />
      </View>

      {inspire.isPending && <LoadingSpinner message="Planting story seeds..." color={colors.museAmber} />}
      {inspire.error && <ErrorMessage message={inspire.error.message} />}

      {inspire.data?.seeds?.map((seed, i) => (
        <View key={i} style={styles.seedCard}>
          <Text style={styles.seedTitle}>{seed.title}</Text>
          <Text style={styles.seedPremise}>{seed.premise}</Text>
          <Text style={styles.seedTension}>Key Tension: {seed.key_tension}</Text>
          <Text style={styles.seedOpening}>"{seed.opening_line}"</Text>
          <View style={styles.seedFooter}>
            <View style={styles.tagRow}>
              {seed.traditions_used?.map((t) => (
                <Text key={t} style={styles.tag}>{t}</Text>
              ))}
            </View>
            <Button title="Copy" onPress={() => handleCopy(i)} variant="outline" size="sm" />
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bgPrimary },
  content: { padding: spacing.lg, paddingBottom: 40 },
  form: { gap: spacing.lg, marginBottom: spacing.xl },
  seedCard: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: borderRadius.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.museAmber,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  seedTitle: { ...typography.h3, color: colors.museAmber, marginBottom: spacing.xs },
  seedPremise: { ...typography.body, color: colors.textPrimary },
  seedTension: { ...typography.bodySmall, color: colors.museRose, marginTop: spacing.sm },
  seedOpening: { ...typography.body, color: colors.museTeal, fontStyle: 'italic', marginTop: spacing.sm },
  seedFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, flex: 1 },
  tag: {
    fontSize: 11,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: colors.musePurple + '25',
    color: colors.musePurple,
    overflow: 'hidden',
  },
});
