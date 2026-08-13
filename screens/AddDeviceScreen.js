// screens/AddDeviceScreen.js
// Screen 3 — إضافة جهاز جديد.
// NOTE: no screenshot was provided for this screen; the layout follows the
// established Mulhim design language. Local selection state only — no real pairing.

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { spacing, radius, BOTTOM_NAV_HEIGHT } from '../theme/spacing';
import ScreenHeader from '../components/ScreenHeader';
import SectionTitle from '../components/SectionTitle';
import IconBox from '../components/IconBox';
import PrimaryButton from '../components/PrimaryButton';

// Available devices/services to link. Brand names stay in English, descriptions in Arabic.
const DEVICES = [
  { key: 'whoop',    name: 'WHOOP',       desc: 'الاستشفاء ومعدل ضربات القلب',  icon: 'heart-pulse' },
  { key: 'catapult', name: 'Catapult',    desc: 'الحمل التدريبي والأداء',        icon: 'speedometer' },
  { key: 'garmin',   name: 'Garmin',      desc: 'النشاط والمسافة والسرعة',       icon: 'watch' },
  { key: 'apple',    name: 'Apple Watch', desc: 'اللياقة والنشاط اليومي',        icon: 'watch-variant' },
  { key: 'polar',    name: 'Polar',       desc: 'معدل ضربات القلب والتمارين',    icon: 'heart-outline' },
  { key: 'fitbit',   name: 'Fitbit',      desc: 'الخطوات والنوم والنشاط',        icon: 'walk' },
];

// One selectable device row: check circle (left), text (middle), icon (right).
function DeviceOption({ device, selected, onSelect }) {
  return (
    <TouchableOpacity
      style={[styles.row, selected && styles.rowSelected]}
      onPress={() => onSelect(device.key)}
      activeOpacity={0.85}
    >
      <View style={[styles.radio, selected && styles.radioOn]}>
        {selected ? <Ionicons name="checkmark" size={14} color={colors.onDark} /> : null}
      </View>

      <View style={styles.textBlock}>
        <Text style={styles.name}>{device.name}</Text>
        <Text style={styles.desc}>{device.desc}</Text>
      </View>

      <IconBox size={44} bg={selected ? colors.iconBgMint : colors.iconBg}>
        <MaterialCommunityIcons name={device.icon} size={22} color={colors.iconTint} />
      </IconBox>
    </TouchableOpacity>
  );
}

export default function AddDeviceScreen({ goBack }) {
  const [selected, setSelected] = useState(null);

  const handleContinue = () => {
    const device = DEVICES.find((d) => d.key === selected);
    Alert.alert(
      'ربط الجهاز',
      `تم بدء ربط ${device.name} بنجاح (محاكاة)`,
      [{ text: 'حسناً', onPress: goBack }]
    );
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          title="إضافة جهاز جديد"
          subtitle="اختر جهازك لبدء المزامنة"
          onBack={goBack}
        />

        <SectionTitle style={styles.sectionSpacing}>الأجهزة المتاحة</SectionTitle>

        {DEVICES.map((device) => (
          <DeviceOption
            key={device.key}
            device={device}
            selected={selected === device.key}
            onSelect={setSelected}
          />
        ))}
      </ScrollView>

      {/* Pinned CTA above the bottom nav */}
      <View style={styles.footer}>
        <PrimaryButton
          label="متابعة للربط"
          onPress={handleContinue}
          disabled={!selected}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    paddingHorizontal: spacing.screenH,
    paddingTop: 4,
    paddingBottom: BOTTOM_NAV_HEIGHT + 100, // clear the pinned footer + nav
  },
  sectionSpacing: { marginTop: 16 },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 12,
  },
  rowSelected: { borderColor: colors.primary, borderWidth: 1.5 },

  radio: {
    width: 24, height: 24, borderRadius: 12,
    borderWidth: 1.5, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  radioOn: { backgroundColor: colors.primary, borderColor: colors.primary },

  textBlock: { flex: 1, alignItems: 'flex-end', marginHorizontal: 12 },
  name: { fontSize: 16, fontWeight: '700', color: colors.text, textAlign: 'right', writingDirection: 'rtl' },
  desc: { fontSize: 13, color: colors.textMuted, marginTop: 3, textAlign: 'right', writingDirection: 'rtl' },

  footer: {
    position: 'absolute',
    left: 0, right: 0,
    bottom: BOTTOM_NAV_HEIGHT,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.screenH,
    paddingVertical: 12,
  },
});
