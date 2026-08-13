// components/DeviceCard.js
// Dark teal connected-device card with a left→right gradient background.
// Header reads RTL: [dot][متصل] on the RIGHT, brand name to its LEFT.
//
// stats: array of { label, value } — rendered RIGHT-to-LEFT (index 0 = rightmost).

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { radius } from '../theme/spacing';

export default function DeviceCard({
  brand,
  statusText = 'متصل',
  syncText,
  chart,
  stats = [],
  footerText,
  onDetails,
}) {
  return (
    <LinearGradient
      colors={colors.darkCardGrad}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      {/* header: chart on the left, brand block on the right */}
      <View style={styles.top}>
        {chart}
        <View style={styles.brandBlock}>
          <View style={styles.headerRow}>
            {/* brand on the LEFT */}
            <Text style={styles.brand}>{brand}</Text>
            {/* status group on the RIGHT: متصل then dot (dot is rightmost) */}
            <View style={styles.statusGroup}>
              <Text style={styles.status}>{statusText}</Text>
              <View style={styles.dot} />
            </View>
          </View>
          <Text style={styles.sync}>{syncText}</Text>
        </View>
      </View>

      {/* stats row (right-to-left) */}
      <View style={styles.statsRow}>
        {stats.map((s, i) => (
          <View key={i} style={styles.stat}>
            <Text style={styles.statLabel}>{s.label}</Text>
            <Text style={styles.statValue}>{s.value}</Text>
          </View>
        ))}
      </View>

      {/* footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.detailsBtn} onPress={onDetails} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={14} color={colors.mint} />
          <Text style={styles.detailsText}>عرض التفاصيل</Text>
        </TouchableOpacity>
        <Text style={styles.footerText}>{footerText}</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    padding: 18,
    marginBottom: 14,
    overflow: 'hidden', // keep the gradient inside the rounded corners
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brandBlock: { alignItems: 'flex-end', flex: 1, marginLeft: 12 },
  headerRow: { flexDirection: 'row', alignItems: 'center' },
  brand: { color: colors.onDark, fontSize: 20, fontWeight: '800' },
  statusGroup: { flexDirection: 'row', alignItems: 'center', marginLeft: 10 },
  status: { color: colors.onDarkMuted, fontSize: 13, writingDirection: 'rtl' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.mint, marginLeft: 5 },
  sync: { color: colors.onDarkMuted, fontSize: 12, marginTop: 4, writingDirection: 'rtl' },

  statsRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.borderDark,
  },
  stat: { flex: 1, alignItems: 'center' },
  statLabel: { color: colors.onDarkMuted, fontSize: 12, marginBottom: 4, writingDirection: 'rtl' },
  statValue: { color: colors.onDark, fontSize: 17, fontWeight: '700' },

  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 },
  detailsBtn: { flexDirection: 'row', alignItems: 'center' },
  detailsText: { color: colors.mint, fontSize: 13, marginLeft: 3, writingDirection: 'rtl' },
  footerText: { color: colors.onDark, fontSize: 13, flex: 1, textAlign: 'right', marginLeft: 10, writingDirection: 'rtl' },
});