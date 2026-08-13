// theme/spacing.js
// Shared spacing, radius, and layout constants for consistent screens.

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  screenH: 20, // default horizontal screen padding
};

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
  pill: 999,
};

// Height reserved for the fixed bottom nav bar.
// Add this (+ a little) as bottom padding on scrollable content
// so the nav never covers the last items.
export const BOTTOM_NAV_HEIGHT = 78;