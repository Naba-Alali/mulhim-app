// components/MetricCard.js
// A white stat card: icon circle on top, big value, unit, muted caption. Centered.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';
import { radius } from '../theme/spacing';

export default function MetricCard({ icon, value, unit, caption }) {
  return (
    <View style={styles.card}>
      {icon}
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.unit}>{unit}</Text>
      <Text style={styles.caption}>{caption}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  value: { fontSize: 30, fontWeight: '800', color: colors.text, marginTop: 10 },
  unit: { fontSize: 14, fontWeight: '700', color: colors.text, marginTop: 2 },
  caption: {
    fontSize: 12, color: colors.textMuted, marginTop: 4,
    textAlign: 'center', writingDirection: 'rtl',
  },
});