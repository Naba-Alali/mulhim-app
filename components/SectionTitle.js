// components/SectionTitle.js
// Bold, right-aligned section heading (e.g. "التخصيص المتقدم").

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function SectionTitle({ children, style }) {
  return <Text style={[styles.title, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20, fontWeight: '800', color: colors.text,
    textAlign: 'right', writingDirection: 'rtl',
    marginBottom: 12,
  },
});