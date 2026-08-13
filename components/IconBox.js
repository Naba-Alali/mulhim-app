// components/IconBox.js
// A rounded container for a single icon. Pass radius = size/2 for a circle.

import React from 'react';
import { View, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function IconBox({ children, size = 46, radius = 14, bg = colors.iconBg, style }) {
  return (
    <View
      style={[
        styles.box,
        { width: size, height: size, borderRadius: radius, backgroundColor: bg },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center' },
});