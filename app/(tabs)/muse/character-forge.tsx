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
import TraditionTag from '../../../src/components/muse/TraditionTag';
import { useCharacterForge } from '../../../src/api/muse-generate';
import { useHistoryStore } from '../../../src/stores/generationHistory';
import type { CharacterForgeRequest } from '../../../src/api/types';

const ROLE_OPTIONS = [
  { label: 'Protagonist', value: 'protagonist' },
  { label: 'Antagonist', value: 'antagonist' },
  { label: 'Mentor', value: 'mentor' },
  { label: 'Trickster', value: 'trickster' },
  { label: 'Guardian', value: 'guardian' },
];

const ERA_OPTIONS = [
  { label: 'Mythic', value: 'mythic' },
  { label: 'Ancient', value: 'ancient' },
  { label: 'Medieval', value: 'medieval' },
  { label: 'Modern', value: 'modern' },
  { label: 'Futuristic', value: 'futuristic' },
];

export default function CharacterForgeScreen() {
  const forge = useCharacterForge();
  const addEntry = useHistoryStore((s) => s.addEntry);
  const [form, setForm] = useState<CharacterForgeRequest>({
    archetype: '',
    traditions: [],
    role: 'protagonist',
    era: 'mythic',
    traits: [],
    quality: 'fast',
  });

  const handleGenerate = () => {
    if (!form.archetype.trim()) return;
    forge.mutate(form, {
      onSuccess: (data) => addEntry('character', data),
    });
  };

  const handleCopy = async () => {
    if (!forge.data) return;
    const d = forge.data;
    const text = `# ${d.name} — ${d.epithet}\n\nOrigin: ${d.origin}\nAppearance: ${d.appearance}\nPersonality: ${d.personality}\nWeapon: ${d.weapon_or_tool}\nCompanion: ${d.companion}\nInner Conflict: ${d.inner_conflict}\nQuest: ${d.quest}`;
    await Clipboard.setStringAsync(text);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.form}>
        <TextInput
          label="Archetype"
          value={form.archetype}
          onChangeText={(v) => setForm({ ...form, archetype: v })}
          placeholder="e.g. Reluctant warrior, wise sage..."
        />
        <TraditionPicker
          label="Traditions"
          selected={form.traditions || []}
          onChange={(t) => setForm({ ...form, traditions: t })}
        />
        <View style={styles.formRow}>
          <Select
            label="Role"
            options={ROLE_OPTIONS}
            value={form.role || ''}
            onChange={(v) => setForm({ ...form, role: v })}
            containerStyle={styles.formHalf}
          />
          <Select
            label="Era"
            options={ERA_OPTIONS}
            value={form.era || ''}
            onChange={(v) => setForm({ ...form, era: v })}
            containerStyle={styles.formHalf}
          />
        </View>
        <QualityPicker
          value={form.quality || 'fast'}
          onChange={(v) => setForm({ ...form, quality: v })}
        />
        <Button
          title="Forge Character"
          onPress={handleGenerate}
          variant="muse"
          loading={forge.isPending}
          disabled={!form.archetype.trim()}
        />
      </View>

      {forge.isPending && <LoadingSpinner message="Forging your character..." color={colors.museAmber} />}
      {forge.error && <ErrorMessage message={forge.error.message} />}

      {forge.data && (
        <View style={styles.result}>
          <Text style={styles.charName}>{forge.data.name}</Text>
          <Text style={styles.charEpithet}>{forge.data.epithet}</Text>

          <ProfileField label="Origin" value={forge.data.origin} />
          <ProfileField label="Appearance" value={forge.data.appearance} />
          <ProfileField label="Personality" value={forge.data.personality} />
          <ProfileField label="Weapon / Tool" value={forge.data.weapon_or_tool} />
          <ProfileField label="Companion" value={forge.data.companion} />
          <ProfileField label="Inner Conflict" value={forge.data.inner_conflict} />
          <ProfileField label="Quest" value={forge.data.quest} />

          <View style={styles.tagRow}>
            {forge.data.traditions_drawn_from?.map((t) => (
              <TraditionTag key={t} tradition={t} />
            ))}
          </View>

          <Button title="Copy to Clipboard" onPress={handleCopy} variant="outline" size="sm" />
        </View>
      )}
    </ScrollView>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value}</Text>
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
  charName: { ...typography.h1, color: colors.museAmber },
  charEpithet: { ...typography.body, color: colors.musePurple, fontStyle: 'italic', marginBottom: spacing.lg },
  field: { marginBottom: spacing.md },
  fieldLabel: { ...typography.label, color: colors.musePurple, textTransform: 'uppercase', letterSpacing: 0.5 },
  fieldValue: { ...typography.body, color: colors.textPrimary, lineHeight: 24, marginTop: 2 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginVertical: spacing.md },
});
