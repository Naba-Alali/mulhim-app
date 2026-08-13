// components/TestResultCard.js
// Test-result row with a colored trend chip on the left.
// Props: title, subtitle, value, trend ('up'|'down'|'flat'), deltaText, icon.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { radius } from '../theme/spacing';

// Visual config per trend direction.
const TRENDS = {
  up:   { bg: colors.trendUpBg,   fg: colors.trendUpText,   icon: 'trending-up' },
  down: { bg: colors.trendDownBg, fg: colors.trendDownText, icon: 'trending-down' },
  flat: { bg: colors.trendFlatBg, fg: colors.trendFlatText, icon: 'remove' },
};

export default function TestResultCard({ icon, title, subtitle, value, trend = 'up', deltaText }) {
  const cfg = TRENDS[trend] || TRENDS.up;

  return (
    <View style={styles.card}>
      {/* LEFT: colored result chip (value + trend) */}
      <View style={[styles.chip, { backgroundColor: cfg.bg }]}>
        <Text style={styles.value}>{value}</Text>
        {deltaText ? (
          <View style={styles.deltaRow}>
            <Ionicons name={cfg.icon} size={13} color={cfg.fg} />
            <Text style={[styles.delta, { color: cfg.fg }]}>{deltaText}</Text>
          </View>
        ) : null}
      </View>

      {/* MIDDLE: title + previous-result subtitle */}
      <View style={styles.textBlock}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      {/* RIGHT: icon */}
      {icon}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  chip: {
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems: 'center',
    minWidth: 74,
  },
  value: { fontSize: 17, fontWeight: '800', color: colors.text, writingDirection: 'rtl' },
  deltaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  delta: { fontSize: 12, fontWeight: '700', marginLeft: 3, writingDirection: 'rtl' },

  textBlock: { flex: 1, alignItems: 'flex-end', marginHorizontal: 12 },
  title: { fontSize: 15, fontWeight: '700', color: colors.text, textAlign: 'right', writingDirection: 'rtl' },
  subtitle: { fontSize: 12, color: colors.textMuted, marginTop: 3, textAlign: 'right', writingDirection: 'rtl' },
});