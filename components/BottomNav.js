// components/BottomNav.js
// Shared, fixed bottom navigation used by every screen.
// Order matches the screenshots (left→right): workout, nutrition, +, AI, home.
// `active` highlights a tab (default 'home'); `onCenterPress` handles the "+".

import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { BOTTOM_NAV_HEIGHT } from '../theme/spacing';

export default function BottomNav({ active = 'home', onCenterPress }) {
  const tint = (key) => (active === key ? colors.navActive : colors.navInactive);

  return (
    <View style={styles.wrap}>
      <TouchableOpacity style={styles.item} activeOpacity={0.7}>
        <MaterialCommunityIcons name="dumbbell" size={26} color={tint('workout')} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.item} activeOpacity={0.7}>
        <MaterialCommunityIcons name="silverware-fork-knife" size={26} color={tint('nutrition')} />
      </TouchableOpacity>

      {/* Central raised "+" button */}
      <View style={styles.item}>
        <TouchableOpacity style={styles.centerBtn} activeOpacity={0.85} onPress={onCenterPress}>
          <Ionicons name="add" size={34} color={colors.onDark} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.item} activeOpacity={0.7}>
        <Ionicons name="sparkles-outline" size={24} color={tint('ai')} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.item} activeOpacity={0.7}>
        <Ionicons name="home-outline" size={26} color={tint('home')} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: BOTTOM_NAV_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: 10, // sits above the home indicator
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  centerBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -34, // raise above the bar like the screenshots
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});
