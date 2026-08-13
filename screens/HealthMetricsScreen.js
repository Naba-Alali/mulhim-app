// screens/HealthMetricsScreen.js
// Screen 1 — المقاييس الصحية (matches profile.png).

import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { spacing, BOTTOM_NAV_HEIGHT } from '../theme/spacing';
import ScreenHeader from '../components/ScreenHeader';
import SectionTitle from '../components/SectionTitle';
import MetricCard from '../components/MetricCard';
import NavigationCard from '../components/NavigationCard';
import IconBox from '../components/IconBox';

export default function HealthMetricsScreen({ navigate }) {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader title="المقاييس الصحية" onSettings={() => {}} />

      {/* --- 2x2 metric grid --- */}
      <View style={styles.row}>
        <MetricCard
          value="18.8"
          unit="BMI"
          caption="مؤشر كتلة الجسم"
          icon={
            <IconBox size={40} radius={20} bg={colors.iconBg}>
              <MaterialCommunityIcons name="scale-balance" size={20} color={colors.iconTint} />
            </IconBox>
          }
        />
        <View style={styles.gap} />
        <MetricCard
          value="1434"
          unit="Kcal"
          caption="إجمالي السعرات الصحية"
          icon={
            <IconBox size={40} radius={20} bg={colors.warmBg}>
              <Ionicons name="flame" size={20} color={colors.flame} />
            </IconBox>
          }
        />
      </View>

      <View style={styles.row}>
        <MetricCard
          value="0"
          unit="خطوة"
          caption="إجمالي عدد الخطوات"
          icon={
            <IconBox size={40} radius={20} bg={colors.iconBg}>
              <MaterialCommunityIcons name="shoe-print" size={20} color={colors.iconTint} />
            </IconBox>
          }
        />
        <View style={styles.gap} />
        <MetricCard
          value="1934"
          unit="Kcal"
          caption="إجمالي السعرات المستهلكة"
          icon={
            <IconBox size={40} radius={20} bg={colors.warmBg}>
              <MaterialCommunityIcons name="target" size={20} color={colors.gold} />
            </IconBox>
          }
        />
      </View>

      {/* --- التخصيص المتقدم --- */}
      <SectionTitle style={styles.sectionSpacing}>التخصيص المتقدم</SectionTitle>

      <NavigationCard
        title="تخصيص أكبر عبر الجينات"
        subtitle="اكتشف رؤيتك المستقبلية للتخصيص المتقدم"
        onPress={() => {}}
        icon={
          <IconBox bg={colors.iconBg}>
            <MaterialCommunityIcons name="dna" size={22} color={colors.iconTint} />
          </IconBox>
        }
      />

      <NavigationCard
        dark
        title="ترقية إلى Premium"
        subtitle="احصل على 50 رسالة يوماً من المدرب الذكي وميزات متقدمة"
        onPress={() => {}}
        icon={
          <IconBox bg="rgba(255,255,255,0.12)">
            <MaterialCommunityIcons name="crown-outline" size={22} color={colors.mint} />
          </IconBox>
        }
      />

      {/* --- الأداء الرياضي --- */}
      <SectionTitle style={styles.sectionSpacing}>الأداء الرياضي</SectionTitle>

      <NavigationCard
        title="نتائج الاختبارات الرياضية"
        subtitle="تابع نتائج اختباراتك وتطور مستواك"
        onPress={() => navigate('SportsTests')}
        icon={
          <IconBox bg={colors.iconBg}>
            <Ionicons name="trending-up" size={22} color={colors.iconTint} />
          </IconBox>
        }
      />

      <NavigationCard
        title="الأجهزة المتصلة"
        subtitle="اربط أجهزتك وتابع بيانات أدائك"
        onPress={() => navigate('ConnectedDevices')}
        icon={
          <IconBox bg={colors.iconBg}>
            <Ionicons name="watch-outline" size={22} color={colors.iconTint} />
          </IconBox>
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    paddingHorizontal: spacing.screenH,
    paddingTop: 8,
    paddingBottom: BOTTOM_NAV_HEIGHT + 24,
  },
  row: { flexDirection: 'row', marginBottom: 12 },
  gap: { width: 12 },
  sectionSpacing: { marginTop: 20 },
});