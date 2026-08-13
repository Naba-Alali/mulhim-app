// components/ScreenHeader.js
// Centered title with optional subtitle, back chevron (left), and gear (right).

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function ScreenHeader({ title, subtitle, onBack, onSettings }) {
  return (
    <View style={styles.wrap}>
      {/* LEFT slot: back chevron or spacer */}
      {onBack ? (
        <TouchableOpacity style={styles.side} onPress={onBack} hitSlop={8} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={26} color={colors.text} />
        </TouchableOpacity>
      ) : (
        <View style={styles.side} />
      )}

      {/* CENTER: title + optional subtitle */}
      <View style={styles.center}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      {/* RIGHT slot: gear or spacer */}
      {onSettings ? (
        <TouchableOpacity style={styles.gear} onPress={onSettings} hitSlop={8} activeOpacity={0.7}>
          <Ionicons name="settings-outline" size={20} color={colors.text} />
        </TouchableOpacity>
      ) : (
        <View style={styles.side} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, minHeight: 48 },
  side: { width: 40, alignItems: 'center', justifyContent: 'center' },
  center: { flex: 1, alignItems: 'center' },
  title: {
    fontSize: 22, fontWeight: '800', color: colors.text,
    textAlign: 'center', writingDirection: 'rtl',
  },
  subtitle: {
    fontSize: 13, color: colors.textMuted, marginTop: 4,
    textAlign: 'center', writingDirection: 'rtl',
  },
  gear: {
    width: 40, height: 40, borderRadius: 20,
    borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card,
    alignItems: 'center', justifyContent: 'center',
  },
});