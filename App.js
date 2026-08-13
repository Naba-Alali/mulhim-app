// App.js — Mulhim prototype foundation
// Lightweight custom navigation (no external library) for Snack reliability.

import React, { useState, useCallback } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import colors from './theme/colors';
import { spacing } from './theme/spacing';
import BottomNav from './components/BottomNav';
import HealthMetricsScreen from './screens/HealthMetricsScreen'; 
import ConnectedDevicesScreen from './screens/ConnectedDevicesScreen'; 
import AddDeviceScreen from './screens/AddDeviceScreen'; 
import SportsTestsScreen from './screens/SportsTestsScreen'; 
import AddTestResultScreen from './screens/AddTestResultScreen'; 

const SCREEN_TITLES = {
  HealthMetrics:    'المقاييس الصحية',
  ConnectedDevices: 'الأجهزة المتصلة',
  AddDevice:        'إضافة جهاز جديد',
  SportsTests:      'نتائج الاختبارات الرياضية',
  AddTestResult:    'إضافة نتيجة اختبار',
};

// Placeholder for screens not built yet (2–5).
function PlaceholderScreen({ routeKey, navigate, goBack, canGoBack }) {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.phTitle}>{SCREEN_TITLES[routeKey]}</Text>
      <Text style={styles.phHint}>شاشة مؤقتة — سيتم بناؤها لاحقًا</Text>
      <View style={styles.phButtons}>
        <TouchableOpacity style={styles.phBtn} onPress={() => navigate('AddDevice')}>
          <Text style={styles.phBtnText}>إضافة جهاز جديد</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.phBtn} onPress={() => navigate('AddTestResult')}>
          <Text style={styles.phBtnText}>إضافة نتيجة اختبار</Text>
        </TouchableOpacity>
        {canGoBack && (
          <TouchableOpacity style={[styles.phBtn, styles.phBackBtn]} onPress={goBack}>
            <Text style={[styles.phBtnText, { color: colors.onDark }]}>رجوع</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

// Picks the component for the current route.
function renderScreen(routeKey, nav) {
  switch (routeKey) {
    case 'HealthMetrics':
      return <HealthMetricsScreen {...nav} />;
    case 'ConnectedDevices':
      return <ConnectedDevicesScreen {...nav} />;
    case 'AddDevice':
      return <AddDeviceScreen {...nav} />;
    case 'SportsTests':
      return <SportsTestsScreen {...nav} />;
    case 'AddTestResult':
      return <AddTestResultScreen {...nav} />;
    default:
      return <PlaceholderScreen routeKey={routeKey} {...nav} />;
  }
}

export default function App() {
  const [stack, setStack] = useState(['HealthMetrics']);
  const current = stack[stack.length - 1];

  const navigate = useCallback((routeKey) => setStack((s) => [...s, routeKey]), []);
  const goBack = useCallback(
    () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)),
    []
  );
  const canGoBack = stack.length > 1;

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      {renderScreen(current, { navigate, goBack, canGoBack })}
      <BottomNav active="home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  phTitle: {
    fontSize: 24, fontWeight: '800', color: colors.text,
    textAlign: 'center', writingDirection: 'rtl',
  },
  phHint: {
    fontSize: 14, color: colors.textMuted, marginTop: 8,
    textAlign: 'center', writingDirection: 'rtl',
  },
  phButtons: { marginTop: 28, width: '100%' },
  phBtn: {
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
    borderRadius: 14, paddingVertical: 14, paddingHorizontal: 16,
    alignItems: 'center', marginBottom: 12,
  },
  phBtnText: { color: colors.text, fontSize: 15, fontWeight: '600', writingDirection: 'rtl' },
  phBackBtn: { backgroundColor: colors.primary, borderColor: colors.primary },
});