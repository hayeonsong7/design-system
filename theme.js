/**
 * Design System Tokens
 * Figma에서 추출한 디자인 토큰 정의
 * 이 파일의 값들은 CSS Custom Properties(--sds-*)의 기본값(fallback)으로 사용됩니다.
 */

// ─── Color Tokens ───────────────────────────────────────────────

export const colors = {
  // Background
  background: {
    default: {
      DEFAULT: '#ffffff',
      hover: '#f5f5f5',
      secondary: '#f5f5f5',
      'secondary-hover': '#e6e6e6',
      tertiary: '#d9d9d9',
      'tertiary-hover': '#b3b3b3',
    },
    disabled: {
      DEFAULT: '#d9d9d9',
    },
    brand: {
      DEFAULT: '#2c2c2c',
      hover: '#1e1e1e',
      secondary: '#e6e6e6',
      'secondary-hover': '#d9d9d9',
    },
    neutral: {
      DEFAULT: '#5a5a5a',
      hover: '#434343',
      secondary: '#cdcdcd',
      'secondary-hover': '#b2b2b2',
      tertiary: '#e3e3e3',
      'tertiary-hover': '#cdcdcd',
    },
    positive: {
      DEFAULT: '#14ae5c',
      hover: '#009951',
      secondary: '#cff7d3',
      'secondary-hover': '#aff4c6',
      tertiary: '#ebffee',
      'tertiary-hover': '#cff7d3',
    },
    warning: {
      DEFAULT: '#e8b931',
      hover: '#e5a000',
      secondary: '#fff1c2',
      tertiary: '#fffbeb',
      'tertiary-hover': '#fff1c2',
    },
    danger: {
      DEFAULT: '#ec221f',
      hover: '#c00f0c',
      secondary: '#fdd3d0',
      'secondary-hover': '#fcb3ad',
      tertiary: '#fee9e7',
      'tertiary-hover': '#fdd3d0',
    },
    utilities: {
      scrim: '#ffffffcc',
    },
  },

  // Border
  border: {
    default: {
      DEFAULT: '#d9d9d9',
      secondary: '#757575',
      tertiary: '#383838',
    },
    disabled: {
      DEFAULT: '#b3b3b3',
    },
    brand: {
      DEFAULT: '#2c2c2c',
    },
    neutral: {
      DEFAULT: '#303030',
    },
    positive: {
      DEFAULT: '#02542d',
    },
    warning: {
      DEFAULT: '#522504',
    },
    danger: {
      DEFAULT: '#900b09',
    },
  },

  // Text
  text: {
    default: {
      DEFAULT: '#1e1e1e',
      secondary: '#757575',
      tertiary: '#b3b3b3',
    },
    disabled: {
      DEFAULT: '#b3b3b3',
      'on-disabled': '#b3b3b3',
    },
    brand: {
      DEFAULT: '#2c2c2c',
      secondary: '#444444',
    },
    neutral: {
      DEFAULT: '#303030',
      secondary: '#5a5a5a',
    },
    positive: {
      DEFAULT: '#02542d',
    },
    warning: {
      DEFAULT: '#522504',
    },
    danger: {
      DEFAULT: '#900b09',
    },
  },

  // Icon
  icon: {
    default: {
      DEFAULT: '#1e1e1e',
      secondary: '#757575',
      tertiary: '#b3b3b3',
    },
    disabled: {
      DEFAULT: '#b3b3b3',
    },
    brand: {
      DEFAULT: '#2c2c2c',
    },
    neutral: {
      DEFAULT: '#303030',
    },
    positive: {
      DEFAULT: '#02542d',
    },
    warning: {
      DEFAULT: '#522504',
    },
    danger: {
      DEFAULT: '#900b09',
    },
  },

  // Black (utility alpha colors)
  black: {
    100: 'rgba(12, 12, 13, 0.05)',
    200: 'rgba(12, 12, 13, 0.1)',
  },
};

// ─── Typography Tokens ──────────────────────────────────────────

export const typography = {
  fontFamily: {
    sans: 'Inter',
    mono: 'Roboto Mono',
  },

  fontSize: {
    'title-hero': ['72px', { lineHeight: '1.2', letterSpacing: '-3px', fontWeight: '700' }],
    'title-page': ['48px', { lineHeight: '1.2', letterSpacing: '-2px', fontWeight: '700' }],
    subtitle: ['32px', { lineHeight: '1.2', letterSpacing: '0px', fontWeight: '400' }],
    heading: ['24px', { lineHeight: '1.2', letterSpacing: '-2px', fontWeight: '600' }],
    subheading: ['20px', { lineHeight: '1.2', letterSpacing: '0px', fontWeight: '400' }],
    'body-base': ['16px', { lineHeight: '1.4', letterSpacing: '0px', fontWeight: '400' }],
    'body-small': ['14px', { lineHeight: '1.4', letterSpacing: '0px', fontWeight: '400' }],
    'body-code': ['16px', { lineHeight: '1.3', letterSpacing: '0px', fontWeight: '400' }],
  },

  fontWeight: {
    regular: '400',
    strong: '600',
    semibold: '600',
    bold: '700',
  },
};

// ─── Size / Spacing Tokens ──────────────────────────────────────

export const size = {
  radius: {
    200: '8px',
    400: '16px',
    full: '9999px',
  },
  stroke: {
    border: '1px',
  },
  space: {
    200: '8px',
    300: '12px',
    400: '16px',
    600: '24px',
    800: '32px',
    1200: '48px',
    1600: '64px',
    4000: '160px',
  },
  depth: {
    0: '0px',
    '025': '1px',
    100: '4px',
  },
};

// ─── CSS Custom Properties Map ──────────────────────────────────
// CSS :root에 주입할 변수 맵

export const cssVariables = {
  // Background
  '--sds-color-background-default-default': '#ffffff',
  '--sds-color-background-default-default-hover': '#f5f5f5',
  '--sds-color-background-default-secondary': '#f5f5f5',
  '--sds-color-background-default-secondary-hover': '#e6e6e6',
  '--sds-color-background-default-tertiary': '#d9d9d9',
  '--sds-color-background-default-tertiary-hover': '#b3b3b3',
  '--sds-color-background-disabled-default': '#d9d9d9',
  '--sds-color-background-brand-default': '#2c2c2c',
  '--sds-color-background-brand-hover': '#1e1e1e',
  '--sds-color-background-brand-secondary': '#e6e6e6',
  '--sds-color-background-brand-secondary-hover': '#d9d9d9',
  '--sds-color-background-neutral-default': '#5a5a5a',
  '--sds-color-background-neutral-hover': '#434343',
  '--sds-color-background-neutral-secondary': '#cdcdcd',
  '--sds-color-background-neutral-secondary-hover': '#b2b2b2',
  '--sds-color-background-neutral-tertiary': '#e3e3e3',
  '--sds-color-background-neutral-tertiary-hover': '#cdcdcd',
  '--sds-color-background-positive-default': '#14ae5c',
  '--sds-color-background-positive-hover': '#009951',
  '--sds-color-background-positive-secondary': '#cff7d3',
  '--sds-color-background-positive-secondary-hover': '#aff4c6',
  '--sds-color-background-positive-tertiary': '#ebffee',
  '--sds-color-background-positive-tertiary-hover': '#cff7d3',
  '--sds-color-background-warning-default': '#e8b931',
  '--sds-color-background-warning-hover': '#e5a000',
  '--sds-color-background-warning-secondary': '#fff1c2',
  '--sds-color-background-warning-tertiary': '#fffbeb',
  '--sds-color-background-warning-tertiary-hover': '#fff1c2',
  '--sds-color-background-danger-default': '#ec221f',
  '--sds-color-background-danger-hover': '#c00f0c',
  '--sds-color-background-danger-secondary': '#fdd3d0',
  '--sds-color-background-danger-secondary-hover': '#fcb3ad',
  '--sds-color-background-danger-tertiary': '#fee9e7',
  '--sds-color-background-danger-tertiary-hover': '#fdd3d0',
  '--sds-color-background-utilities-scrim': '#ffffffcc',

  // Border
  '--sds-color-border-default-default': '#d9d9d9',
  '--sds-color-border-default-secondary': '#757575',
  '--sds-color-border-default-tertiary': '#383838',
  '--sds-color-border-disabled-default': '#b3b3b3',
  '--sds-color-border-brand-default': '#2c2c2c',
  '--sds-color-border-neutral-default': '#303030',
  '--sds-color-border-positive-default': '#02542d',
  '--sds-color-border-warning-default': '#522504',
  '--sds-color-border-danger-default': '#900b09',

  // Text
  '--sds-color-text-default-default': '#1e1e1e',
  '--sds-color-text-default-secondary': '#757575',
  '--sds-color-text-default-tertiary': '#b3b3b3',
  '--sds-color-text-disabled-default': '#b3b3b3',
  '--sds-color-text-disabled-on-disabled': '#b3b3b3',
  '--sds-color-text-brand-default': '#2c2c2c',
  '--sds-color-text-brand-secondary': '#444444',
  '--sds-color-text-neutral-default': '#303030',
  '--sds-color-text-neutral-secondary': '#5a5a5a',
  '--sds-color-text-positive-default': '#02542d',
  '--sds-color-text-warning-default': '#522504',
  '--sds-color-text-danger-default': '#900b09',

  // Icon
  '--sds-color-icon-default-default': '#1e1e1e',
  '--sds-color-icon-default-secondary': '#757575',
  '--sds-color-icon-default-tertiary': '#b3b3b3',
  '--sds-color-icon-disabled-default': '#b3b3b3',
  '--sds-color-icon-brand-default': '#2c2c2c',
  '--sds-color-icon-neutral-default': '#303030',
  '--sds-color-icon-positive-default': '#02542d',
  '--sds-color-icon-warning-default': '#522504',
  '--sds-color-icon-danger-default': '#900b09',

  // Typography
  '--sds-typography-title-hero-font-family': 'Inter',
  '--sds-typography-title-hero-font-weight': '700',
  '--sds-typography-title-hero-size': '72px',
  '--sds-typography-title-page-font-family': 'Inter',
  '--sds-typography-title-page-font-weight': '700',
  '--sds-typography-title-page-size-base': '48px',
  '--sds-typography-subtitle-font-family': 'Inter',
  '--sds-typography-subtitle-font-weight': '400',
  '--sds-typography-subtitle-size-base': '32px',
  '--sds-typography-heading-font-family': 'Inter',
  '--sds-typography-heading-font-weight': '600',
  '--sds-typography-heading-size-base': '24px',
  '--sds-typography-subheading-font-family': 'Inter',
  '--sds-typography-subheading-font-weight': '400',
  '--sds-typography-subheading-size-medium': '20px',
  '--sds-typography-body-font-family': 'Inter',
  '--sds-typography-body-font-weight-regular': '400',
  '--sds-typography-body-size-medium': '16px',
  '--sds-typography-body-size-small': '14px',
  '--sds-typography-code-font-family': 'Roboto Mono',
  '--sds-typography-code-font-weight': '400',
  '--sds-typography-code-size-base': '16px',

  // Typography (추가)
  '--sds-typography-body-font-weight-strong': '600',

  // Size
  '--sds-size-radius-200': '8px',
  '--sds-size-radius-400': '16px',
  '--sds-size-radius-full': '9999px',
  '--sds-size-stroke-border': '1px',
  '--sds-size-space-200': '8px',
  '--sds-size-space-300': '12px',
  '--sds-size-space-400': '16px',
  '--sds-size-space-600': '24px',
  '--sds-size-space-800': '32px',
  '--sds-size-space-1200': '48px',
  '--sds-size-space-1600': '64px',
  '--sds-size-space-4000': '160px',
  '--sds-size-depth-0': '0px',
  '--sds-size-depth-025': '1px',
  '--sds-size-depth-100': '4px',

  // Black (utility alpha)
  '--sds-color-black-100': 'rgba(12, 12, 13, 0.05)',
  '--sds-color-black-200': 'rgba(12, 12, 13, 0.1)',
};
