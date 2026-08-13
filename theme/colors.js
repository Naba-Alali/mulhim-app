// theme/colors.js
// Centralized Mulhim palette — sampled directly from the final UI screenshots.
// Screens should NEVER hardcode hex values; always import from here.

const colors = {
  // Backgrounds
  background:   '#F6F7F9', // app page background (light off-white)
  card:         '#FFFFFF', // white cards
  darkCard:     '#183A3D', // dark teal cards (Connected Devices)
  darkCardDeep: '#14332F', // slightly deeper teal (mascot hero card)
  // Dark device-card gradient (light near the ring → darker to the right)
  darkCardGrad: ['#2F5A61', '#264B4D', '#1E3838'],

  // Teal / brand
  primary:       '#2E5A64', // main dark teal: save button, Premium card, center "+"
  primaryDark:   '#25505A',
  secondaryTeal: '#37676F', // medium teal: "ربط الجهاز"

  // Mint accent
  mint:     '#A1DBCC', // progress rings, "connected" dot, dark-card highlights
  mintText: '#5F9E8A', // improvement text ("تحسن") on light backgrounds

  // Icon containers
  iconBg:     '#E9F1EF', // pale icon box background
  iconBgMint: '#CFEAE0', // stronger mint icon box (test rows)
  iconTint:   '#6E9B8F', // sage icon color inside boxes

  // Metric card accents
  warmBg: '#F6EEDF', // cream circle behind flame / target icons
  flame:  '#E3A45C', // orange flame (health calories)
  gold:   '#D8B36A', // gold target (consumed calories)

  // Text
  text:        '#1E2A2E', // primary headings / dark text
  textMuted:   '#8A9199', // muted subtitles / captions
  onDark:      '#FFFFFF', // text on dark teal cards
  onDarkMuted: '#9FB6B2', // muted text on dark teal cards

  // Borders / dividers
  border:     '#EAEBEE', // light card borders
  borderDark: '#2A4A4D', // dividers inside dark cards

  // Bottom navigation
  navInactive: '#8A9199',
  navActive:   '#2E5A64',

  // Trend result chips (نتائج الاختبارات)
  trendUpBg:     '#E4F3EC', trendUpText:   '#2F7D5F', // تحسّن
  trendDownBg:   '#FBECE9', trendDownText: '#C0503B', // تراجع
  trendFlatBg:   '#EEF0F2', trendFlatText: '#7A828A', // ثابت
};

export default colors;
