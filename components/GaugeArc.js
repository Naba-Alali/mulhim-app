
// Top semicircle gauge with value + caption below (used for Catapult "312 Player Load").
// `progress` is decorative here (0..1) since there's no fixed max in the design.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import colors from '../theme/colors';

export default function GaugeArc({
  size = 112,
  stroke = 9,
  progress = 0.62,
  value,
  caption,
}) {
  const r = (size - stroke) / 2;
  const cx = size / 2;
  const cy = size / 2;

  // point on the arc for a given angle (degrees, 180 = left, 0 = right, over the top)
  const polar = (deg) => {
    const rad = (Math.PI / 180) * deg;
    return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
  };

  const start = polar(180);
  const full = polar(0);
  const end = polar(180 * (1 - progress));

  const track = `M ${start.x} ${start.y} A ${r} ${r} 0 0 1 ${full.x} ${full.y}`;
  const prog = `M ${start.x} ${start.y} A ${r} ${r} 0 0 1 ${end.x} ${end.y}`;

  return (
    <View style={{ width: size, alignItems: 'center' }}>
      <Svg width={size} height={size / 2 + stroke}>
        <Path d={track} stroke={colors.borderDark} strokeWidth={stroke} fill="none" strokeLinecap="round" />
        <Path d={prog} stroke={colors.mint} strokeWidth={stroke} fill="none" strokeLinecap="round" />
      </Svg>
      {/* pull the labels up into the arc opening */}
      <View style={[styles.labels, { marginTop: -(size / 2) + 4 }]}>
        {value ? <Text style={styles.value}>{value}</Text> : null}
        {caption ? <Text style={styles.caption}>{caption}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  labels: { alignItems: 'center' },
  value: { color: colors.onDark, fontSize: 26, fontWeight: '800' },
  caption: { color: colors.onDarkMuted, fontSize: 12, marginTop: 1 },
});