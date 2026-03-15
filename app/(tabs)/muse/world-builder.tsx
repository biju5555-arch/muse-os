import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { colors } from '../../../src/theme/colors';
import { typography } from '../../../src/theme/typography';
import { borderRadius, spacing } from '../../../src/theme/spacing';
import Select from '../../../src/components/ui/Select';
import Button from '../../../src/components/ui/Button';
import LoadingSpinner from '../../../src/components/ui/LoadingSpinner';
import ErrorMessage from '../../../src/components/ui/ErrorMessage';
import TraditionPicker from '../../../src/components/muse/TraditionPicker';
import QualityPicker from '../../../src/components/muse/QualityPicker';
import TraditionTag from '../../../src/components/muse/TraditionTag';
import { useWorldBuild } from '../../../src/api/muse-generate';
import { useHistoryStore } from '../../../src/stores/generationHistory';
import type { WorldBuildRequest } from '../../../src/api/types';

const CREATION_TYPES = [
  { label: 'Cosmic Egg', value: 'cosmic_egg' },
  { label: 'Ex Nihilo', value: 'ex_nihilo' },
  { label: 'World Parents', value: 'world_parents' },
  { label: 'Sacrifice', value: 'sacrifice' },
  { label: 'Emergence', value: 'emergence' },
  { label: 'Earth Diver', value: 'earth_diver' },
];

const ETHICS_OPTIONS = [
  { label: 'Dharma', value: 'dharma' },
  { label: 'Virtue Ethics', value: 'virtue' },
  { label: 'Ma\'at', value: 'maat' },
  { label: 'Wu Wei', value: 'wu_wei' },
];

const TIME_OPTIONS = [
  { label: 'Cyclical', value: 'cyclical' },
  { label: 'Linear', value: 'linear' },
  { label: 'Spiral', value: 'spiral' },
];

const ESCHATOLOGY_OPTIONS = [
  { label: 'Renewal', value: 'renewal' },
  { label: 'Dissolution', value: 'dissolution' },
  { label: 'Transformation', value: 'transformation' },
];

export default function WorldBuilderScreen() {
  const worldBuild = useWorldBuild();
  const addEntry = useHistoryStore((s) => s.addEntry);
  const [form, setForm] = useState<WorldBuildRequest>({
    creation_type: 'cosmic_egg',
    pantheon_traditions: [],
    ethics: 'dharma',
    time_system: 'cyclical',
    eschatology: 'renewal',
    quality: 'fast',
  });

  const handleGenerate = () => {
    worldBuild.mutate(form, {
      onSuccess: (data) => addEntry('world', data),
    });
  };

  const handleCopy = async () => {
    if (!worldBuild.data) return;
    const d = worldBuild.data;
    const text = `# ${d.name}\n\n## Creation Story\n${d.creation_story}\n\n## Cosmology\n${d.cosmology}\n\n## Pantheon\n${d.pantheon_summary}\n\n## Moral Framework\n${d.moral_framework}\n\n## Time & Fate\n${d.time_and_fate}\n\n## End of World\n${d.end_of_world}`;
    await Clipboard.setStringAsync(text);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.form}>
        <Select
          label="Creation Type"
          options={CREATION_TYPES}
          value={form.creation_type || ''}
          onChange={(v) => setForm({ ...form, creation_type: v })}
        />
        <TraditionPicker
          label="Pantheon Traditions"
          selected={form.pantheon_traditions || []}
          onChange={(t) => setForm({ ...form, pantheon_traditions: t })}
        />
        <View style={styles.formRow}>
          <Select
            label="Ethics"
            options={ETHICS_OPTIONS}
            value={form.ethics || ''}
            onChange={(v) => setForm({ ...form, ethics: v })}
            containerStyle={styles.formHalf}
          />
          <Select
            label="Time System"
            options={TIME_OPTIONS}
            value={form.time_system || ''}
            onChange={(v) => setForm({ ...form, time_system: v })}
            containerStyle={styles.formHalf}
          />
        </View>
        <Select
          label="Eschatology"
          options={ESCHATOLOGY_OPTIONS}
          value={form.eschatology || ''}
          onChange={(v) => setForm({ ...form, eschatology: v })}
        />
        <QualityPicker
          value={form.quality || 'fast'}
          onChange={(v) => setForm({ ...form, quality: v })}
        />
        <Button
          title="Build World"
          onPress={handleGenerate}
          variant="muse"
          loading={worldBuild.isPending}
        />
      </View>

      {worldBuild.isPending && <LoadingSpinner message="Building your world..." color={colors.museAmber} />}
      {worldBuild.error && <ErrorMessage message={worldBuild.error.message} />}

      {worldBuild.data && (
        <View style={styles.result}>
          <Text style={styles.resultTitle}>{worldBuild.data.name}</Text>

          <Section title="Creation Story" content={worldBuild.data.creation_story} />
          <Section title="Cosmology" content={worldBuild.data.cosmology} />
          <Section title="Pantheon" content={worldBuild.data.pantheon_summary} />
          <Section title="Moral Framework" content={worldBuild.data.moral_framework} />
          <Section title="Time & Fate" content={worldBuild.data.time_and_fate} />
          <Section title="End of World" content={worldBuild.data.end_of_world} />

          <View style={styles.tagRow}>
            {worldBuild.data.traditions_drawn_from?.map((t) => (
              <TraditionTag key={t} tradition={t} />
            ))}
          </View>

          <Button title="Copy to Clipboard" onPress={handleCopy} variant="outline" size="sm" />
        </View>
      )}
    </ScrollView>
  );
}

function Section({ title, content }: { title: string; content: string }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionContent}>{content}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bgPrimary },
  content: { padding: spacing.lg, paddingBottom: 40 },
  form: { gap: spacing.lg, marginBottom: spacing.xl },
  formRow: { flexDirection: 'row', gap: spacing.md },
  formHalf: { flex: 1 },
  result: {
    backgroundColor: colors.bgSecondary,
    borderRadius: borderRadius.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.musePurple,
    padding: spacing.lg,
  },
  resultTitle: { ...typography.h1, color: colors.museAmber, marginBottom: spacing.md },
  section: { marginBottom: spacing.lg },
  sectionTitle: { ...typography.h3, color: colors.musePurple, marginBottom: spacing.xs },
  sectionContent: { ...typography.body, color: colors.textPrimary, lineHeight: 26 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginVertical: spacing.md },
});
