/**
 * BimaLink Design System Tokens
 * Consistent design tokens for the entire application
 */

export const designTokens = {
  colors: {
    primary: {
      50: "#EEF2FF",
      100: "#E0E7FF",
      500: "#6366F1",
      600: "#4F46E5",
      700: "#4338CA",
    },
    secondary: {
      500: "#3B82F6",
      600: "#2563EB",
    },
    accent: {
      500: "#10B981",
      600: "#059669",
    },
    warning: {
      500: "#F59E0B",
      600: "#D97706",
    },
    error: {
      500: "#EF4444",
      600: "#DC2626",
    },
    gray: {
      50: "#F9FAFB",
      100: "#F3F4F6",
      200: "#E5E7EB",
      500: "#6B7280",
      600: "#4B5563",
      700: "#374151",
      800: "#1F2937",
      900: "#111827",
    },
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    "2xl": "48px",
  },
  borderRadius: {
    sm: "6px",
    md: "8px",
    lg: "12px",
    xl: "16px",
  },
  fontSize: {
    xs: "12px",
    sm: "14px",
    base: "14px",
    lg: "16px",
    xl: "18px",
    "2xl": "24px",
    "3xl": "30px",
  },
  shadows: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  },
  transitions: {
    default: "transition-all duration-200",
    fast: "transition-all duration-150",
    slow: "transition-all duration-300",
  },
} as const;

export type DesignTokens = typeof designTokens;

