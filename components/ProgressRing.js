// components/ProgressRing.js
// Full circular progress ring with a centered label (used for WHOOP "72% الاستشفاء").

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import colors from '../theme/colors';

export default function ProgressRing({
  size = 92,
  stroke = 9,
  progress = 0.72,
  label,
  caption,
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = c * progress;
  const center = size / 2;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        {/* track */}
        <Circle cx={center} cy={center} r={r} stroke={colors.borderDark} strokeWidth={stroke} fill="none" />
        {/* progress arc (starts at top, goes clockwise) */}
        <Circle
          cx={center}
          cy={center}
          r={r}
          stroke={colors.mint}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={`${dash} ${c}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
        />
      </Svg>
      <View style={styles.center}>
        {label ? <Text style={styles.label}>{label}</Text> : null}
        {caption ? <Text style={styles.caption}>{caption}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  label: { color: colors.onDark, fontSize: 20, fontWeight: '800' },
  caption: { color: colors.mint, fontSize: 11, marginTop: 1, writingDirection: 'rtl' },
});