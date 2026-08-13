// screens/SportsTestsScreen.js
// Screen 4 — نتائج الاختبارات الرياضية (matches tests.png).

import React from 'react';

import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { spacing, radius, BOTTOM_NAV_HEIGHT } from '../theme/spacing';
import ScreenHeader from '../components/ScreenHeader';
import SectionTitle from '../components/SectionTitle';
import TestResultCard from '../components/TestResultCard';
import IconBox from '../components/IconBox';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {LinearGradient } from 'expo-linear-gradient';

// Test rows data. Icon family + name kept per-row.
const TESTS = [
  { title: 'القفز العمودي', prev: 'السابق: 45 سم • ١٠ أغسطس', value: '48 سم', improve: 'تحسن 6.7%', fam: MaterialCommunityIcons, icon: 'human-handsup' },
  { title: 'اختبار الرشاقة (T-Test)', prev: 'السابق: 9.6 ثانية • ٨ أغسطس', value: '9.4 ثانية', improve: 'تحسن', fam: MaterialCommunityIcons, icon: 'run-fast' },
  { title: 'اختبار التحمل (VO₂ max)', prev: 'السابق: 45 • ٦ أغسطس', value: '47', improve: 'تحسن', fam: Ionicons, icon: 'stopwatch-outline' },
  { title: 'اختبار الثبات (Plank)', prev: 'السابق: 1:55 دقيقة • ٣ أغسطس', value: '2:10 دقيقة', improve: 'تحسن', fam: MaterialCommunityIcons, icon: 'yoga' },
];

export default function SportsTestsScreen({ navigate, goBack }) {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader
        title="نتائج الاختبارات الرياضية"
        subtitle="تابع نتائج اختباراتك وتطور أدائك"
        onBack={goBack}
      />

      {/* --- Latest test hero card --- */}
      <LinearGradient
        colors={colors.darkCardGrad}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        {/* LEFT: running Mulhim mascot — transparent PNG, sits directly on the card */}
        <View style={styles.mascotWrap}>
          <Image
            source={require('../assets/mascut-run.png')}
            style={styles.mascotImg}
            resizeMode="contain"
          />
        </View>

        {/* RIGHT: test info (RTL, right-aligned) */}
        <View style={styles.heroText}>
          <Text style={styles.heroLabel}>آخر اختبار</Text>
          <Text style={styles.heroDate}>١٠ أغسطس ٢٠٢٦</Text>
          <Text style={styles.heroTest}>عدو ٤٠ متر</Text>
          <Text style={styles.heroResult}>5.8 ثانية</Text>
          <Text style={styles.heroCompare}>
            <Text style={styles.heroCompareMuted}>السابق: 6.1 ثانية • </Text>
            <Text style={styles.heroCompareMint}>↑ تحسن 4.9%</Text>
          </Text>
          <Text style={styles.heroSub}>أداء أفضل من اختبارك السابق</Text>
        </View>
      </LinearGradient>

      {/* --- ملخص تقدمك --- */}
      <SectionTitle style={styles.sectionSpacing}>ملخص تقدمك</SectionTitle>
      <View style={styles.summaryCard}>
        <View style={styles.summaryCol}>
          <Text style={styles.summaryNum}>٤</Text>
          <Text style={styles.summaryCap}>اختبارات مسجلة</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryCol}>
          <Text style={styles.summaryNum}>٣</Text>
          <Text style={styles.summaryCap}>نتائج تحسنت</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryCol}>
          <Text style={styles.summaryNum}>٣ أيام</Text>
          <Text style={styles.summaryCap}>منذ آخر اختبار</Text>
        </View>
      </View>

      {/* --- نتائج الاختبارات --- */}
      {/* --- نتائج الاختبارات (بطاقة واحدة موحّدة) --- */}
      <SectionTitle style={styles.sectionSpacing}>نتائج الاختبارات</SectionTitle>
      <View style={styles.resultsCard}>
        {TESTS.map((t, i) => {
          const Fam = t.fam;
          return (
            <View key={i}>
              {i > 0 ? <View style={styles.resultDivider} /> : null}
              <View style={styles.resultRow}>
                {/* LEFT: current result + improvement */}
                <View style={styles.resultValueBlock}>
                  <Text style={styles.resultValue}>{t.value}</Text>
                  <View style={styles.improveRow}>
                    <Ionicons name="trending-up" size={13} color={colors.mintText} />
                    <Text style={styles.improveText}>{t.improve}</Text>
                  </View>
                </View>

                {/* RIGHT: test name + previous/date + icon */}
                <View style={styles.resultRightGroup}>
                  <View style={styles.resultNameBlock}>
                    <Text style={styles.resultName}>{t.title}</Text>
                    <Text style={styles.resultSub}>{t.prev}</Text>
                  </View>
                  <IconBox size={44} bg={colors.iconBg}>
                    <Fam name={t.icon} size={22} color={colors.iconTint} />
                  </IconBox>
                </View>
              </View>
            </View>
          );
        })}
      </View>

      {/* + إضافة نتيجة اختبار */}
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigate('AddTestResult')}
        activeOpacity={0.85}
      >
        <Ionicons name="add" size={18} color={colors.onDark} />
        <Text style={styles.addBtnText}>إضافة نتيجة اختبار</Text>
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
  sectionSpacing: { marginTop: 20 },

  // Latest-test hero card
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.xl,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginTop: 8,
    overflow: 'hidden',
  },
  mascotWrap: { width: '38%', alignItems: 'center', justifyContent: 'center' },
  mascotImg: { width: '100%', height: 150 },

  heroText: { flex: 1, alignItems: 'flex-end', justifyContent: 'center' },
  heroLabel: { color: colors.onDarkMuted, fontSize: 14, fontWeight: '500', writingDirection: 'rtl' },
  heroDate: { color: colors.onDarkMuted, fontSize: 13, marginTop: 1, writingDirection: 'rtl' },
  heroTest: { color: colors.onDark, fontSize: 18, fontWeight: '600', marginTop: 12, writingDirection: 'rtl' },
  heroResult: { color: colors.onDark, fontSize: 24, fontWeight: '800', marginTop: 2, writingDirection: 'rtl' },
  heroCompare: { marginTop: 12, textAlign: 'right', writingDirection: 'rtl' },
  heroCompareMuted: { color: colors.onDarkMuted, fontSize: 13 },
  heroCompareMint: { color: colors.mint, fontSize: 13, fontWeight: '600' },
  heroSub: { color: colors.onDarkMuted, fontSize: 12, marginTop: 8, textAlign: 'right', writingDirection: 'rtl' },

  // summary
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 18,
  },
  summaryCol: { flex: 1, alignItems: 'center' },
  summaryNum: { fontSize: 22, fontWeight: '800', color: colors.text },
  summaryCap: { fontSize: 12, color: colors.textMuted, marginTop: 4, textAlign: 'center', writingDirection: 'rtl' },
  divider: { width: 1, backgroundColor: colors.border, marginVertical: 4 },

  // add button
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: 14,
    paddingHorizontal: 28,
    marginTop: 18,
  },
  addBtnText: { color: colors.onDark, fontSize: 15, fontWeight: '700', marginRight: 6, writingDirection: 'rtl' },
  // Unified نتائج الاختبارات card
  resultsCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
  },
  resultDivider: { height: 1, backgroundColor: colors.border },
  resultRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },

  // LEFT: current result + improvement
  resultValueBlock: { alignItems: 'flex-start' },
  resultValue: { fontSize: 16, fontWeight: '600', color: colors.text, writingDirection: 'rtl' },
  improveRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  improveText: { fontSize: 12, fontWeight: '600', color: colors.mintText, marginLeft: 3, writingDirection: 'rtl' },

  // RIGHT: name + previous/date + icon
  resultRightGroup: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
  resultNameBlock: { flex: 1, alignItems: 'flex-end', marginHorizontal: 12 },
  resultName: { fontSize: 15, fontWeight: '600', color: colors.text, textAlign: 'right', writingDirection: 'rtl' },
  resultSub: { fontSize: 12, color: colors.textMuted, marginTop: 3, textAlign: 'right', writingDirection: 'rtl' },
});