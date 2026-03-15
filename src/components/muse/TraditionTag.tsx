import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getTraditionColor } from '../../utils/traditions';
import { borderRadius } from '../../theme/spacing';

interface TraditionTagProps {
  tradition: string;
}

export default function TraditionTag({ tradition }: TraditionTagProps) {
  const color = getTraditionColor(tradition);
  return (
    <View style={[styles.tag, { backgroundColor: color + '25' }]}>
      <Text style={[styles.text, { color }]}>{tradition}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});
