// colorScheme.ts

import { ColorSchemeName } from "react-native";

export interface ThemeColors {
  // Backgrounds
  background: string;
  surface: string;
  elevated: string;

  // Text
  textPrimary: string;
  textSecondary: string;
  textDisabled: string;

  // Borders
  border: string;
  divider: string;

  // Brand
  primary: string;
  primaryHover: string;

  // Status
  success: string;
  danger: string;
  warning: string;
  info: string;

  // Buttons
  buttonPrimary: string;
  buttonSecondary: string;

  // Meeting Controls
  micOn: string;
  micOff: string;
  cameraOn: string;
  cameraOff: string;
  endCall: string;

  // Special
  gradientStart: string;
  gradientEnd: string;

  // Tabbar

  tabbarIconColorDefault : string
  tabbarIconColorActive? : string
}

// 🌙 DARK THEME
export const darkTheme: ThemeColors = {
  // Backgrounds
  background: "#090F13",
  surface: "#1E293B",
  elevated: "#334155",

  // Text
  textPrimary: "#B3A68F",
  textSecondary: "#94A3B8",
  textDisabled: "#64748B",

  // Borders
  border: "#334155",
  divider: "#1E293B",

  // Brand
  primary: "#FF6409",
  primaryHover: "#4338CA",

  // Status
  success: "#22C55E",
  danger: "#EF4444",
  warning: "#F59E0B",
  info: "#3B82F6",

  // Buttons
  buttonPrimary: "#4F46E5",
  buttonSecondary: "#1E293B",

  // Meeting Controls
  micOn: "#22C55E",
  micOff: "#64748B",
  cameraOn: "#22C55E",
  cameraOff: "#64748B",
  endCall: "#EF4444",

  // Gradient
  gradientStart: "#4F46E5",
  gradientEnd: "#7C3AED",


  // Tabbar
  tabbarIconColorDefault: "#828386",
  tabbarIconColorActive: "#FF6409",
  
};

// ☀️ LIGHT THEME
export const lightTheme: ThemeColors = {
  // Backgrounds
  background: "#F8FAFC",
  surface: "#FFFFFF",
  elevated: "#F1F5F9",

  // Text
  textPrimary: "#0F172A",
  textSecondary: "#475569",
  textDisabled: "#94A3B8",

  // Borders
  border: "#E2E8F0",
  divider: "#CBD5F5",

  // Brand
  primary: "#4F46E5",
  primaryHover: "#4338CA",

  // Status
  success: "#16A34A",
  danger: "#DC2626",
  warning: "#D97706",
  info: "#2563EB",

  // Buttons
  buttonPrimary: "#4F46E5",
  buttonSecondary: "#E2E8F0",

  // Meeting Controls
  micOn: "#16A34A",
  micOff: "#94A3B8",
  cameraOn: "#16A34A",
  cameraOff: "#94A3B8",
  endCall: "#DC2626",

  // Gradient
  gradientStart: "#6366F1",
  gradientEnd: "#A78BFA",

  // Tabbar
  tabbarIconColorDefault: "#828386",
  tabbarIconColorActive: "#FF6409",
};

// Helper function
export const getTheme = (mode: ColorSchemeName): ThemeColors => {
  return mode === "dark" ? darkTheme : lightTheme;
}