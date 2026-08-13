// screens/ConnectedDevicesScreen.js
// Screen 2 — الأجهزة المتصلة (matches devises.png).

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { spacing, radius, BOTTOM_NAV_HEIGHT } from '../theme/spacing';
import ScreenHeader from '../components/ScreenHeader';
import SectionTitle from '../components/SectionTitle';
import DeviceCard from '../components/DeviceCard';
import ProgressRing from '../components/ProgressRing';
import GaugeArc from '../components/GaugeArc';
import IconBox from '../components/IconBox';

export default function ConnectedDevicesScreen({ navigate, goBack }) {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader
        title="الأجهزة المتصلة"
        subtitle="تابع بيانات أدائك من أجهزتك الرياضية"
        onBack={goBack}
        onSettings={() => {}}
      />

      {/* أجهزتي */}
      <View style={styles.sectionHead}>
        <SectionTitle style={{ marginBottom: 2 }}>أجهزتي</SectionTitle>
        <Text style={styles.sectionSub}>جهازان متصلان</Text>
      </View>

      {/* WHOOP */}
      <DeviceCard
        brand="WHOOP"
        syncText="آخر مزامنة قبل 5 دقائق"
        chart={<ProgressRing progress={0.72} label="72%" caption="الاستشفاء" />}
        stats={[
          { label: 'الإجهاد', value: '14.2' },
          { label: 'HRV', value: '65' },
          { label: 'نبض الراحة', value: '58' },
          { label: 'النوم', value: '85%' },
        ]}
        footerText="جاهزية جيدة للتمرين"
        onDetails={() => {}}
      />

      {/* Catapult */}
      <DeviceCard
        brand="Catapult"
        syncText="آخر مزامنة قبل دقيقتين"
        chart={<GaugeArc progress={0.62} value="312" caption="Player Load" />}
        stats={[
          { label: 'المسافة', value: '4.2km' },
          { label: 'السرعة القصوى', value: '24km/h' },
          { label: 'الاندفاعات', value: '12' },
          { label: 'مدة النشاط', value: '38min' },
        ]}
        footerText="الحمل التدريبي ضمن نطاقك المعتاد"
        onDetails={() => {}}
      />

      {/* ملخص الأداء اليوم */}
      <SectionTitle style={styles.sectionSpacing}>ملخص الأداء اليوم</SectionTitle>
      <View style={styles.summaryCard}>
        <View style={styles.summaryText}>
          <Text style={styles.summaryTitle}>جاهزية اليوم: جيدة</Text>
          <Text style={styles.summaryDesc}>
            بيانات الاستشفاء والحمل التدريبي تشير إلى جاهزية جيدة للتمرين.
          </Text>
        </View>
        {/* MASCOT PLACEHOLDER — replace with:
            <Image source={require('../assets/mascot.png')} style={{ width: 48, height: 48 }} /> */}
        <IconBox size={48} radius={24} bg={colors.iconBgMint}>
          <Ionicons name="flame" size={24} color={colors.mintText} />
        </IconBox>
      </View>

      {/* أجهزة أخرى */}
      <SectionTitle style={styles.sectionSpacing}>أجهزة أخرى</SectionTitle>
      <View style={styles.garminCard}>
        {/* GARMIN wordmark placeholder — swap for a logo <Image /> if you have the asset */}
        <Text style={styles.garminLogo}>GARMIN</Text>
        <View style={styles.garminMiddle}>
          <View style={styles.statusGroup}>
            <View style={styles.grayDot} />
            <Text style={styles.disconnected}>غير متصل</Text>
          </View>
          <Text style={styles.garminHint}>اربط جهازك لعرض بيانات النشاط</Text>
        </View>
        <TouchableOpacity style={styles.linkBtn} onPress={() => {}} activeOpacity={0.85}>
          <Text style={styles.linkBtnText}>ربط الجهاز</Text>
        </TouchableOpacity>
      </View>

      {/* + إضافة جهاز جديد + */}
      <TouchableOpacity style={styles.addBtn} onPress={() => navigate('AddDevice')} activeOpacity={0.85}>
        <Ionicons name="add" size={18} color={colors.primary} />
        <Text style={styles.addBtnText}>إضافة جهاز جديد</Text>
        <Ionicons name="add" size={18} color={colors.primary} />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    paddingHorizontal: spacing.screenH,
    paddingTop: 4,
    paddingBottom: BOTTOM_NAV_HEIGHT + 24,
  },
  sectionHead: { marginTop: 12, marginBottom: 4 },
  sectionSub: { color: colors.textMuted, fontSize: 13, textAlign: 'right', writingDirection: 'rtl', marginBottom: 12 },
  sectionSpacing: { marginTop: 20 },

  // summary card
  summaryCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.iconBg, borderRadius: radius.lg, padding: 16,
  },
  summaryText: { flex: 1, alignItems: 'flex-end', marginRight: 12 },
  summaryTitle: { color: colors.text, fontSize: 15, fontWeight: '700', textAlign: 'right', writingDirection: 'rtl' },
  summaryDesc: { color: colors.textMuted, fontSize: 13, marginTop: 4, textAlign: 'right', writingDirection: 'rtl' },

  // garmin card
  garminCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.card, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.border, padding: 16,
  },
  garminLogo: { fontSize: 16, fontWeight: '900', color: colors.text, letterSpacing: 1 },
  garminMiddle: { flex: 1, alignItems: 'flex-end', marginHorizontal: 10 },
  statusGroup: { flexDirection: 'row', alignItems: 'center' },
  grayDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.textMuted, marginRight: 5 },
  disconnected: { color: colors.textMuted, fontSize: 13, writingDirection: 'rtl' },
  garminHint: { color: colors.textMuted, fontSize: 12, marginTop: 3, textAlign: 'right', writingDirection: 'rtl' },
  linkBtn: { backgroundColor: colors.secondaryTeal, borderRadius: radius.md, paddingVertical: 10, paddingHorizontal: 16 },
  linkBtnText: { color: colors.onDark, fontSize: 14, fontWeight: '700', writingDirection: 'rtl' },

  // add device button
  addBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: colors.secondaryTeal, borderRadius: radius.md,
    paddingVertical: 14, marginTop: 16,
  },
  addBtnText: { color: colors.primary, fontSize: 15, fontWeight: '700', marginHorizontal: 8, writingDirection: 'rtl' },
});