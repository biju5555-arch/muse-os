import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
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
import { useStoryArchitect } from '../../../src/api/muse-generate';
import { useHistoryStore } from '../../../src/stores/generationHistory';
import type { StoryArchitectRequest } from '../../../src/api/types';

const STRUCTURE_OPTIONS = [
  { label: "Hero's Journey", value: 'hero_journey' },
  { label: 'Three-Act', value: 'three_act' },
  { label: 'Five-Act', value: 'five_act' },
  { label: 'Kishōtenketsu', value: 'kishotenketsu' },
];

const HERO_TYPE_OPTIONS = [
  { label: 'Reluctant', value: 'reluctant' },
  { label: 'Chosen One', value: 'chosen' },
  { label: 'Anti-Hero', value: 'anti_hero' },
  { label: 'Everyday', value: 'everyday' },
];

export default function StoryArchitectScreen() {
  const architect = useStoryArchitect();
  const addEntry = useHistoryStore((s) => s.addEntry);
  const [form, setForm] = useState<StoryArchitectRequest>({
    premise: '',
    structure: 'hero_journey',
    hero_type: 'reluctant',
    traditions: [],
    quality: 'fast',
  });

  const handleGenerate = () => {
    if (form.premise.trim().length < 10) return;
    architect.mutate(form, {
      onSuccess: (data) => addEntry('story', data),
    });
  };

  const handleCopy = async () => {
    if (!architect.data) return;
    const d = architect.data;
    const acts = d.acts?.map((a) => `### ${a.act}: ${a.title}\n${a.events?.join('\n- ')}`).join('\n\n');
    const text = `# ${d.title}\n\n${d.logline}\n\n${acts}\n\n## Mythological Parallels\n${d.mythological_parallels?.join(', ')}\n\n## Themes\n${d.themes?.join(', ')}`;
    await Clipboard.setStringAsync(text);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.form}>
        <TextInput
          label="Premise (min 10 characters)"
          value={form.premise}
          onChangeText={(v) => setForm({ ...form, premise: v })}
          placeholder="A mortal discovers they are the reincarnation of a forgotten god..."
          multiline
          numberOfLines={3}
          style={styles.textarea}
        />
        <TraditionPicker
          label="Traditions"
          selected={form.traditions || []}
          onChange={(t) => setForm({ ...form, traditions: t })}
        />
        <View style={styles.formRow}>
          <Select
            label="Structure"
            options={STRUCTURE_OPTIONS}
            value={form.structure || ''}
            onChange={(v) => setForm({ ...form, structure: v })}
            containerStyle={styles.formHalf}
          />
          <Select
            label="Hero Type"
            options={HERO_TYPE_OPTIONS}
            value={form.hero_type || ''}
            onChange={(v) => setForm({ ...form, hero_type: v })}
            containerStyle={styles.formHalf}
          />
        </View>
        <QualityPicker
          value={form.quality || 'fast'}
          onChange={(v) => setForm({ ...form, quality: v })}
        />
        <Button
          title="Architect Story"
          onPress={handleGenerate}
          variant="muse"
          loading={architect.isPending}
          disabled={form.premise.trim().length < 10}
        />
      </View>

      {architect.isPending && <LoadingSpinner message="Architecting your story..." color={colors.museAmber} />}
      {architect.error && <ErrorMessage message={architect.error.message} />}

      {architect.data && (
        <View style={styles.result}>
          <Text style={styles.storyTitle}>{architect.data.title}</Text>
          <Text style={styles.logline}>{architect.data.logline}</Text>

          {architect.data.acts?.map((act, i) => (
            <ActCard key={i} act={act} />
          ))}

          {architect.data.mythological_parallels?.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Mythological Parallels</Text>
              {architect.data.mythological_parallels.map((p, i) => (
                <Text key={i} style={styles.parallelText}>• {p}</Text>
              ))}
            </View>
          )}

          {architect.data.themes?.length > 0 && (
            <View style={styles.tagRow}>
              {architect.data.themes.map((t) => (
                <Text key={t} style={styles.themeTag}>{t}</Text>
              ))}
            </View>
          )}

          <Button title="Copy to Clipboard" onPress={handleCopy} variant="outline" size="sm" />
        </View>
      )}
    </ScrollView>
  );
}

function ActCard({ act }: { act: { act: string; title: string; events: string[] } }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <TouchableOpacity onPress={() => setExpanded(!expanded)} style={styles.actCard} activeOpacity={0.8}>
      <View style={styles.actHeader}>
        <Text style={styles.actLabel}>{act.act}: {act.title}</Text>
        <Text style={styles.chevron}>{expanded ? '▲' : '▼'}</Text>
      </View>
      {expanded && act.events?.map((event, i) => (
        <Text key={i} style={styles.eventText}>• {event}</Text>
      ))}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bgPrimary },
  content: { padding: spacing.lg, paddingBottom: 40 },
  form: { gap: spacing.lg, marginBottom: spacing.xl },
  formRow: { flexDirection: 'row', gap: spacing.md },
  formHalf: { flex: 1 },
  textarea: { minHeight: 80, textAlignVertical: 'top' },
  result: {
    backgroundColor: colors.bgSecondary,
    borderRadius: borderRadius.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.musePurple,
    padding: spacing.lg,
  },
  storyTitle: { ...typography.h1, color: colors.museAmber, marginBottom: spacing.xs },
  logline: { ...typography.body, color: colors.textSecondary, fontStyle: 'italic', marginBottom: spacing.lg },
  actCard: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  actHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  actLabel: { ...typography.h3, color: colors.musePurple },
  chevron: { color: colors.textMuted, fontSize: 12 },
  eventText: { ...typography.body, color: colors.textPrimary, marginTop: spacing.xs, paddingLeft: spacing.sm },
  section: { marginTop: spacing.lg },
  sectionTitle: { ...typography.h3, color: colors.musePurple, marginBottom: spacing.sm },
  parallelText: { ...typography.body, color: colors.textPrimary, marginBottom: spacing.xs },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginVertical: spacing.md },
  themeTag: {
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    backgroundColor: colors.musePurple + '25',
    color: colors.musePurple,
    overflow: 'hidden',
  },
});
