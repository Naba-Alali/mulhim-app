// screens/AddTestResultScreen.js
// Screen 5 — إضافة نتيجة اختبار. Inline test-type dropdown + custom Arabic calendar.
// No backend, no extra dependencies. Works on Web / iOS / Android.

import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { spacing, radius, BOTTOM_NAV_HEIGHT } from '../theme/spacing';
import ScreenHeader from '../components/ScreenHeader';
import IconBox from '../components/IconBox';
import PrimaryButton from '../components/PrimaryButton';

// Exactly four tests + their result units. '' = no visible unit (VO₂ max).
const TEST_TYPES = [
  { label: 'القفز العمودي', unit: 'سم' },
  { label: 'اختبار الرشاقة (T-Test)', unit: 'ثانية' },
  { label: 'اختبار التحمل (VO₂ max)', unit: '' },
  { label: 'اختبار الثبات (Plank)', unit: 'دقيقة' },
];

// --- Arabic helpers ---------------------------------------------------------
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const AR_WEEKDAYS = ['أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
const toArabicDigits = (val) => String(val).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
const formatArabicDate = (d) => `${toArabicDigits(d.getDate())} ${AR_MONTHS[d.getMonth()]} ${toArabicDigits(d.getFullYear())}`;
const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

// Build a month as weeks of 7 cells (null = blank). Index 0 = Sunday.
function buildMonthGrid(viewDate) {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

export default function AddTestResultScreen({ goBack }) {
  const [testIndex, setTestIndex] = useState(null);
  const [testDropdownOpen, setTestDropdownOpen] = useState(false);
  const [result, setResult] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 7, 13)); // default: ١٣ أغسطس ٢٠٢٦
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [calMonth, setCalMonth] = useState(new Date(2026, 7, 1));
  const [note, setNote] = useState('');

  const today = new Date();
  const selectedTest = testIndex === null ? null : TEST_TYPES[testIndex];
  const unit = selectedTest ? selectedTest.unit : 'سم';
  const isTimeInput = !!selectedTest && selectedTest.unit === 'دقيقة';

  // Only one panel open at a time.
  const toggleDropdown = () => { setCalendarOpen(false); setTestDropdownOpen((o) => !o); };
  const chooseTest = (i) => { setTestIndex(i); setTestDropdownOpen(false); };
  const openCalendar = () => {
    setTestDropdownOpen(false);
    setCalMonth(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1));
    setCalendarOpen((o) => !o);
  };
  const chooseDay = (d) => { setSelectedDate(d); setCalendarOpen(false); };
  const prevMonth = () => setCalMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1));
  const nextMonth = () => setCalMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1));

  const handleSave = () => {
    if (!selectedTest || result.trim() === '') {
      Alert.alert('حقول ناقصة', 'الرجاء اختيار نوع الاختبار وإدخال النتيجة');
      return;
    }
    const unitLabel = selectedTest.unit ? ` ${selectedTest.unit}` : '';
    Alert.alert(
      'تم الحفظ',
      `تم حفظ نتيجة ${selectedTest.label}: ${result}${unitLabel} بتاريخ ${formatArabicDate(selectedDate)}`,
      [{ text: 'حسناً', onPress: goBack }]
    );
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <ScreenHeader title="إضافة نتيجة اختبار" subtitle="سجّل نتيجتك لمتابعة تطور أدائك" />

        {/* نوع الاختبار */}
        <Text style={[styles.label, styles.firstLabel]}>نوع الاختبار</Text>
        <TouchableOpacity style={styles.row} onPress={toggleDropdown} activeOpacity={0.85}>
          <Ionicons name={testDropdownOpen ? 'chevron-down' : 'chevron-back'} size={18} color={colors.textMuted} />
          <Text style={[styles.rowText, !selectedTest && styles.placeholder]}>
            {selectedTest ? selectedTest.label : 'اختر الاختبار'}
          </Text>
          <IconBox size={44} bg={colors.iconBgMint}>
            <MaterialCommunityIcons name="human-handsup" size={22} color={colors.iconTint} />
          </IconBox>
        </TouchableOpacity>

        {/* Inline dropdown */}
        {testDropdownOpen && (
          <View style={styles.dropdown}>
            {TEST_TYPES.map((t, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.option, i > 0 && styles.optionDivider]}
                onPress={() => chooseTest(i)}
                activeOpacity={0.7}
              >
                {testIndex === i
                  ? <Ionicons name="checkmark" size={18} color={colors.primary} />
                  : <View style={{ width: 18 }} />}
                <Text style={[styles.optionText, testIndex === i && styles.optionTextActive]}>{t.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.separator} />

        {/* النتيجة */}
        <Text style={styles.label}>النتيجة</Text>
        <View style={styles.row}>
          {unit ? <Text style={styles.unit}>{unit}</Text> : null}
          <TextInput
            style={styles.resultInput}
            value={result}
            onChangeText={setResult}
            keyboardType={isTimeInput ? 'default' : 'numeric'}
            placeholder="0"
            placeholderTextColor={colors.textMuted}
            textAlign="right"
          />
          <IconBox size={44} bg={colors.iconBgMint}>
            <MaterialCommunityIcons name="ruler" size={22} color={colors.iconTint} />
          </IconBox>
        </View>

        {/* تاريخ الاختبار */}
        <Text style={styles.label}>تاريخ الاختبار</Text>
        <TouchableOpacity style={styles.row} onPress={openCalendar} activeOpacity={0.85}>
          <Ionicons name={calendarOpen ? 'chevron-down' : 'chevron-back'} size={18} color={colors.textMuted} />
          <Text style={styles.rowText}>{formatArabicDate(selectedDate)}</Text>
          <IconBox size={44} bg={colors.iconBgMint}>
            <Ionicons name="calendar-outline" size={22} color={colors.iconTint} />
          </IconBox>
        </TouchableOpacity>

        {/* Inline calendar */}
        {calendarOpen && (
          <View style={styles.calendar}>
            <View style={styles.calHeader}>
              {/* left arrow = next month (RTL) */}
              <TouchableOpacity onPress={nextMonth} hitSlop={8} style={styles.calArrow}>
                <Ionicons name="chevron-back" size={20} color={colors.text} />
              </TouchableOpacity>
              <Text style={styles.calTitle}>
                {`${AR_MONTHS[calMonth.getMonth()]} ${toArabicDigits(calMonth.getFullYear())}`}
              </Text>
              {/* right arrow = previous month (RTL) */}
              <TouchableOpacity onPress={prevMonth} hitSlop={8} style={styles.calArrow}>
                <Ionicons name="chevron-forward" size={20} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.weekRow}>
              {AR_WEEKDAYS.map((w, i) => (
                <Text key={i} style={styles.weekday}>{w}</Text>
              ))}
            </View>

            {buildMonthGrid(calMonth).map((week, wi) => (
              <View key={wi} style={styles.weekRow}>
                {week.map((day, di) => {
                  if (!day) return <View key={di} style={styles.dayCell} />;
                  const isSel = sameDay(day, selectedDate);
                  const isToday = sameDay(day, today);
                  return (
                    <TouchableOpacity key={di} style={styles.dayCell} onPress={() => chooseDay(day)} activeOpacity={0.7}>
                      <View style={[styles.dayInner, isSel && styles.daySelected, !isSel && isToday && styles.dayToday]}>
                        <Text style={[styles.dayText, isSel && styles.dayTextSelected]}>
                          {toArabicDigits(day.getDate())}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
          </View>
        )}

        {/* ملاحظة */}
        <Text style={styles.label}>ملاحظة</Text>
        <View style={styles.noteBox}>
          <TextInput
            style={styles.noteInput}
            value={note}
            onChangeText={setNote}
            placeholder="أضف ملاحظة"
            placeholderTextColor={colors.textMuted}
            multiline
            textAlign="right"
          />
        </View>

        {/* حفظ + إلغاء */}
        <PrimaryButton label="حفظ النتيجة" onPress={handleSave} style={styles.saveBtn} />
        <TouchableOpacity onPress={goBack} style={styles.cancel} activeOpacity={0.7}>
          <Text style={styles.cancelText}>إلغاء</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    paddingHorizontal: spacing.screenH,
    paddingTop: 4,
    paddingBottom: BOTTOM_NAV_HEIGHT + 40,
  },

  label: {
    fontSize: 16, fontWeight: '700', color: colors.text,
    textAlign: 'right', writingDirection: 'rtl',
    marginTop: 20, marginBottom: 10,
  },
  firstLabel: { marginTop: 34 }, // comfortable header→form gap

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 10,
    paddingHorizontal: 12,
    minHeight: 64,
  },
  rowText: {
    flex: 1, fontSize: 15, color: colors.text,
    textAlign: 'right', writingDirection: 'rtl', marginHorizontal: 12,
  },
  placeholder: { color: colors.textMuted },

  // dropdown
  dropdown: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    marginTop: 8,
  },
  option: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  optionDivider: { borderTopWidth: 1, borderTopColor: colors.border },
  optionText: { flex: 1, fontSize: 15, color: colors.text, textAlign: 'right', writingDirection: 'rtl', marginLeft: 12 },
  optionTextActive: { color: colors.primary, fontWeight: '700' },

  separator: { height: 1, backgroundColor: colors.border, marginVertical: 22 },

  unit: { fontSize: 15, color: colors.textMuted, writingDirection: 'rtl' },
  resultInput: {
    flex: 1, fontSize: 22, fontWeight: '800', color: colors.text,
    marginHorizontal: 12, paddingVertical: 8,
  },

  // calendar
  calendar: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginTop: 8,
  },
  calHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  calArrow: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  calTitle: { fontSize: 15, fontWeight: '700', color: colors.text, writingDirection: 'rtl' },
  weekRow: { flexDirection: 'row-reverse', marginTop: 6 }, // row-reverse → أحد on the right
  weekday: { flex: 1, textAlign: 'center', color: colors.textMuted, fontSize: 12, writingDirection: 'rtl' },
  dayCell: { flex: 1, alignItems: 'center', paddingVertical: 3 },
  dayInner: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  daySelected: { backgroundColor: colors.primary },
  dayToday: { borderWidth: 1, borderColor: colors.primary },
  dayText: { fontSize: 14, color: colors.text },
  dayTextSelected: { color: colors.onDark, fontWeight: '700' },

  // note
  noteBox: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 64,
  },
  noteInput: { fontSize: 15, color: colors.text, textAlign: 'right', writingDirection: 'rtl', minHeight: 48, textAlignVertical: 'top' },

  saveBtn: { marginTop: 24 },
  cancel: { alignItems: 'center', marginTop: 16, paddingVertical: 8 },
  cancelText: { color: colors.primary, fontSize: 15, fontWeight: '700', writingDirection: 'rtl' },
});