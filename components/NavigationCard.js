// components/NavigationCard.js
// Row card: icon box (right), title + subtitle (right-aligned), chevron (left).
// Pass `dark` for the teal Premium-style variant.

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { radius } from '../theme/spacing';

export default function NavigationCard({ title, subtitle, icon, onPress, dark = false }) {
  const titleColor = dark ? colors.onDark : colors.text;
  const subColor = dark ? colors.onDarkMuted : colors.textMuted;
  const chevColor = dark ? colors.onDarkMuted : colors.textMuted;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.card, dark ? styles.dark : styles.light]}
    >
      {/* chevron on the LEFT (points left = "go" in RTL) */}
      <Ionicons name="chevron-back" size={20} color={chevColor} />

      {/* text block fills the middle, aligned right */}
      <View style={styles.textBlock}>
        <Text style={[styles.title, { color: titleColor }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: subColor }]}>{subtitle}</Text>
        ) : null}
      </View>

      {/* icon box on the RIGHT */}
      {icon}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.lg,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  light: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  dark: { backgroundColor: colors.primary },
  textBlock: { flex: 1, marginHorizontal: 12, alignItems: 'flex-end' },
  title: { fontSize: 16, fontWeight: '700', textAlign: 'right', writingDirection: 'rtl' },
  subtitle: { fontSize: 13, marginTop: 3, textAlign: 'right', writingDirection: 'rtl' },
});