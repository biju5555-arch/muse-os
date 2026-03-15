import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { colors } from '../../src/theme/colors';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import TextInput from '../../src/components/ui/TextInput';
import Button from '../../src/components/ui/Button';
import LoadingSpinner from '../../src/components/ui/LoadingSpinner';
import ErrorMessage from '../../src/components/ui/ErrorMessage';
import AnswerPanel from '../../src/components/ask/AnswerPanel';
import { useAsk } from '../../src/api/ask';

export default function AskScreen() {
  const [question, setQuestion] = useState('');
  const [saveCards, setSaveCards] = useState(false);
  const ask = useAsk();

  const handleSubmit = () => {
    if (!question.trim()) return;
    ask.mutate({ question: question.trim(), save_cards: saveCards });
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
        <Text style={styles.title}>Ask Muse OS</Text>
        <Text style={styles.subtitle}>
          Ask any question and receive wisdom from three perspectives
        </Text>

        <View style={styles.inputRow}>
          <TextInput
            value={question}
            onChangeText={setQuestion}
            placeholder="What is the nature of consciousness?"
            onSubmitEditing={handleSubmit}
            returnKeyType="send"
            containerStyle={styles.inputContainer}
          />
          <Button
            title="Ask"
            onPress={handleSubmit}
            loading={ask.isPending}
            disabled={!question.trim()}
            style={styles.askButton}
          />
        </View>

        <View style={styles.optionRow}>
          <Text
            style={[styles.optionLabel, saveCards && styles.optionLabelActive]}
            onPress={() => setSaveCards(!saveCards)}
          >
            {saveCards ? '☑' : '☐'} Generate flashcards
          </Text>
        </View>

        {ask.isPending && (
          <LoadingSpinner message="Consulting the wisdom traditions..." />
        )}

        {ask.error && (
          <ErrorMessage
            message={ask.error.message}
            onRetry={() => ask.mutate({ question: question.trim(), save_cards: saveCards })}
          />
        )}

        {ask.data && (
          <View style={styles.answers}>
            <AnswerPanel title="Shastra (Sacred Wisdom)" content={ask.data.shastra} color={colors.gold} />
            <AnswerPanel title="Science (Modern Knowledge)" content={ask.data.science} color={colors.blue} />
            <AnswerPanel title="Setu (Bridge)" content={ask.data.setu} color={colors.green} />

            {ask.data.usage && (
              <Text style={styles.usage}>
                Tokens: {ask.data.usage.input_tokens} in / {ask.data.usage.output_tokens} out
              </Text>
            )}
            {ask.data.cards_generated != null && (
              <Text style={styles.usage}>
                {ask.data.cards_generated} flashcard(s) generated
              </Text>
            )}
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
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: 40,
  },
  title: {
    ...typography.h1,
    color: colors.magenta,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  inputRow: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-end',
  },
  inputContainer: {
    flex: 1,
  },
  askButton: {
    marginBottom: 0,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  optionLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  optionLabelActive: {
    color: colors.green,
  },
  answers: {
    gap: spacing.md,
  },
  usage: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'right',
    marginTop: spacing.sm,
  },
});
