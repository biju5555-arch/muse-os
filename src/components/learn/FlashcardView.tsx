import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { borderRadius, spacing } from '../../theme/spacing';
import type { Flashcard } from '../../api/types';

interface FlashcardViewProps {
  card: Flashcard;
  onRate: (rating: number) => void;
  progress: string;
}

export default function FlashcardView({ card, onRate, progress }: FlashcardViewProps) {
  const [flipped, setFlipped] = useState(false);
  const rotation = useSharedValue(0);

  const flip = () => {
    setFlipped(!flipped);
    rotation.value = withTiming(flipped ? 0 : 180, { duration: 400 });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const frontStyle = useAnimatedStyle(() => ({
    transform: [{ rotateY: `${interpolate(rotation.value, [0, 180], [0, 180])}deg` }],
    backfaceVisibility: 'hidden' as const,
  }));

  const backStyle = useAnimatedStyle(() => ({
    transform: [{ rotateY: `${interpolate(rotation.value, [0, 180], [180, 360])}deg` }],
    backfaceVisibility: 'hidden' as const,
  }));

  const handleRate = (rating: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setFlipped(false);
    rotation.value = withTiming(0, { duration: 300 });
    onRate(rating);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.progress}>{progress}</Text>

      <TouchableOpacity onPress={flip} activeOpacity={0.9} style={styles.cardWrapper}>
        <Animated.View style={[styles.card, frontStyle]}>
          <Text style={styles.frontText}>{card.front}</Text>
          <Text style={styles.hint}>Tap to reveal</Text>
        </Animated.View>
        <Animated.View style={[styles.card, styles.cardBack, backStyle]}>
          <Text style={styles.backText}>{card.back}</Text>
          <Text style={styles.meta}>Reviews: {card.review_count}</Text>
        </Animated.View>
      </TouchableOpacity>

      {flipped && (
        <View style={styles.ratingRow}>
          <TouchableOpacity style={[styles.ratingBtn, styles.btnAgain]} onPress={() => handleRate(1)}>
            <Text style={styles.ratingText}>Again</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.ratingBtn, styles.btnHard]} onPress={() => handleRate(2)}>
            <Text style={styles.ratingText}>Hard</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.ratingBtn, styles.btnGood]} onPress={() => handleRate(3)}>
            <Text style={styles.ratingTextDark}>Good</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.ratingBtn, styles.btnEasy]} onPress={() => handleRate(4)}>
            <Text style={styles.ratingTextDark}>Easy</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  progress: {
    ...typography.bodySmall,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  cardWrapper: {
    width: '100%',
    minHeight: 200,
  },
  card: {
    backgroundColor: colors.bgSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.xl,
    minHeight: 200,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: '100%',
  },
  cardBack: {
    backgroundColor: colors.bgCard,
  },
  frontText: {
    ...typography.h3,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: 28,
  },
  backText: {
    ...typography.body,
    color: colors.green,
    textAlign: 'center',
    lineHeight: 26,
  },
  hint: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.lg,
  },
  meta: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.md,
  },
  ratingRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xl,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  ratingBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: borderRadius.md,
    minWidth: 72,
    alignItems: 'center',
  },
  btnAgain: { backgroundColor: colors.red },
  btnHard: { backgroundColor: colors.museAmber },
  btnGood: { backgroundColor: colors.green },
  btnEasy: { backgroundColor: colors.blue },
  ratingText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  ratingTextDark: { color: colors.bgPrimary, fontWeight: '600', fontSize: 14 },
});
