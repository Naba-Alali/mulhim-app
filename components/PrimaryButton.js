// components/PrimaryButton.js
// Full-width teal button. Greys out when `disabled`.

import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../theme/colors';
import { radius } from '../theme/spacing';

export default function PrimaryButton({ label, onPress, disabled = false, style }) {
  return (
    <TouchableOpacity
      style={[styles.btn, disabled && styles.disabled, style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.85}
    >
      <Text style={[styles.text, disabled && styles.textDisabled]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { backgroundColor: colors.border },
  text: { color: colors.onDark, fontSize: 16, fontWeight: '700', writingDirection: 'rtl' },
  textDisabled: { color: colors.textMuted },
});