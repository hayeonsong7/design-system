/**
 * Tailwind CSS Configuration
 * Figma 디자인 시스템 토큰을 CSS Custom Properties(var)로 연결
 * 헥스코드 대신 CSS 변수를 사용하여 테마 전환이 용이하도록 구성
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx,html}', './public/**/*.html'],
  theme: {
    extend: {
      // ─── Colors ─────────────────────────────────────────────
      colors: {
        // Background
        bg: {
          default: {
            DEFAULT: 'var(--sds-color-background-default-default)',
            hover: 'var(--sds-color-background-default-default-hover)',
            secondary: 'var(--sds-color-background-default-secondary)',
            'secondary-hover': 'var(--sds-color-background-default-secondary-hover)',
            tertiary: 'var(--sds-color-background-default-tertiary)',
            'tertiary-hover': 'var(--sds-color-background-default-tertiary-hover)',
          },
          disabled: {
            DEFAULT: 'var(--sds-color-background-disabled-default)',
          },
          brand: {
            DEFAULT: 'var(--sds-color-background-brand-default)',
            hover: 'var(--sds-color-background-brand-hover)',
            secondary: 'var(--sds-color-background-brand-secondary)',
            'secondary-hover': 'var(--sds-color-background-brand-secondary-hover)',
          },
          neutral: {
            DEFAULT: 'var(--sds-color-background-neutral-default)',
            hover: 'var(--sds-color-background-neutral-hover)',
            secondary: 'var(--sds-color-background-neutral-secondary)',
            'secondary-hover': 'var(--sds-color-background-neutral-secondary-hover)',
            tertiary: 'var(--sds-color-background-neutral-tertiary)',
            'tertiary-hover': 'var(--sds-color-background-neutral-tertiary-hover)',
          },
          positive: {
            DEFAULT: 'var(--sds-color-background-positive-default)',
            hover: 'var(--sds-color-background-positive-hover)',
            secondary: 'var(--sds-color-background-positive-secondary)',
            'secondary-hover': 'var(--sds-color-background-positive-secondary-hover)',
            tertiary: 'var(--sds-color-background-positive-tertiary)',
            'tertiary-hover': 'var(--sds-color-background-positive-tertiary-hover)',
          },
          warning: {
            DEFAULT: 'var(--sds-color-background-warning-default)',
            hover: 'var(--sds-color-background-warning-hover)',
            secondary: 'var(--sds-color-background-warning-secondary)',
            tertiary: 'var(--sds-color-background-warning-tertiary)',
            'tertiary-hover': 'var(--sds-color-background-warning-tertiary-hover)',
          },
          danger: {
            DEFAULT: 'var(--sds-color-background-danger-default)',
            hover: 'var(--sds-color-background-danger-hover)',
            secondary: 'var(--sds-color-background-danger-secondary)',
            'secondary-hover': 'var(--sds-color-background-danger-secondary-hover)',
            tertiary: 'var(--sds-color-background-danger-tertiary)',
            'tertiary-hover': 'var(--sds-color-background-danger-tertiary-hover)',
          },
          scrim: 'var(--sds-color-background-utilities-scrim)',
        },

        // Border
        border: {
          default: {
            DEFAULT: 'var(--sds-color-border-default-default)',
            secondary: 'var(--sds-color-border-default-secondary)',
            tertiary: 'var(--sds-color-border-default-tertiary)',
          },
          disabled: {
            DEFAULT: 'var(--sds-color-border-disabled-default)',
          },
          brand: {
            DEFAULT: 'var(--sds-color-border-brand-default)',
          },
          neutral: {
            DEFAULT: 'var(--sds-color-border-neutral-default)',
          },
          positive: {
            DEFAULT: 'var(--sds-color-border-positive-default)',
          },
          warning: {
            DEFAULT: 'var(--sds-color-border-warning-default)',
          },
          danger: {
            DEFAULT: 'var(--sds-color-border-danger-default)',
          },
        },

        // Text
        text: {
          default: {
            DEFAULT: 'var(--sds-color-text-default-default)',
            secondary: 'var(--sds-color-text-default-secondary)',
            tertiary: 'var(--sds-color-text-default-tertiary)',
          },
          disabled: {
            DEFAULT: 'var(--sds-color-text-disabled-default)',
            'on-disabled': 'var(--sds-color-text-disabled-on-disabled)',
          },
          brand: {
            DEFAULT: 'var(--sds-color-text-brand-default)',
            secondary: 'var(--sds-color-text-brand-secondary)',
          },
          neutral: {
            DEFAULT: 'var(--sds-color-text-neutral-default)',
            secondary: 'var(--sds-color-text-neutral-secondary)',
          },
          positive: {
            DEFAULT: 'var(--sds-color-text-positive-default)',
          },
          warning: {
            DEFAULT: 'var(--sds-color-text-warning-default)',
          },
          danger: {
            DEFAULT: 'var(--sds-color-text-danger-default)',
          },
        },

        // Icon
        icon: {
          default: {
            DEFAULT: 'var(--sds-color-icon-default-default)',
            secondary: 'var(--sds-color-icon-default-secondary)',
            tertiary: 'var(--sds-color-icon-default-tertiary)',
          },
          disabled: {
            DEFAULT: 'var(--sds-color-icon-disabled-default)',
          },
          brand: {
            DEFAULT: 'var(--sds-color-icon-brand-default)',
          },
          neutral: {
            DEFAULT: 'var(--sds-color-icon-neutral-default)',
          },
          positive: {
            DEFAULT: 'var(--sds-color-icon-positive-default)',
          },
          warning: {
            DEFAULT: 'var(--sds-color-icon-warning-default)',
          },
          danger: {
            DEFAULT: 'var(--sds-color-icon-danger-default)',
          },
        },

        // Utility
        black: {
          100: 'var(--sds-color-black-100)',
          200: 'var(--sds-color-black-200)',
        },
      },

      // ─── Typography ─────────────────────────────────────────
      fontFamily: {
        sans: ['var(--sds-typography-body-font-family)', 'Inter', 'sans-serif'],
        mono: ['var(--sds-typography-code-font-family)', 'Roboto Mono', 'monospace'],
      },

      fontSize: {
        'title-hero': [
          'var(--sds-typography-title-hero-size)',
          { lineHeight: '1.2', letterSpacing: '-3px' },
        ],
        'title-page': [
          'var(--sds-typography-title-page-size-base)',
          { lineHeight: '1.2', letterSpacing: '-2px' },
        ],
        subtitle: [
          'var(--sds-typography-subtitle-size-base)',
          { lineHeight: '1.2', letterSpacing: '0px' },
        ],
        heading: [
          'var(--sds-typography-heading-size-base)',
          { lineHeight: '1.2', letterSpacing: '-2px' },
        ],
        subheading: [
          'var(--sds-typography-subheading-size-medium)',
          { lineHeight: '1.2', letterSpacing: '0px' },
        ],
        'body-base': [
          'var(--sds-typography-body-size-medium)',
          { lineHeight: '1.4', letterSpacing: '0px' },
        ],
        'body-small': [
          'var(--sds-typography-body-size-small)',
          { lineHeight: '1.4', letterSpacing: '0px' },
        ],
        'body-code': [
          'var(--sds-typography-code-size-base)',
          { lineHeight: '1.3', letterSpacing: '0px' },
        ],
      },

      fontWeight: {
        regular: 'var(--sds-typography-body-font-weight-regular)',
        strong: 'var(--sds-typography-body-font-weight-strong)',
        semibold: 'var(--sds-typography-heading-font-weight)',
        bold: 'var(--sds-typography-title-hero-font-weight)',
      },

      // ─── Size / Spacing ─────────────────────────────────────
      spacing: {
        'sds-200': 'var(--sds-size-space-200)',
        'sds-300': 'var(--sds-size-space-300)',
        'sds-400': 'var(--sds-size-space-400)',
        'sds-600': 'var(--sds-size-space-600)',
        'sds-800': 'var(--sds-size-space-800)',
        'sds-1200': 'var(--sds-size-space-1200)',
        'sds-1600': 'var(--sds-size-space-1600)',
        'sds-4000': 'var(--sds-size-space-4000)',
      },

      borderRadius: {
        sds: 'var(--sds-size-radius-400)',
      },

      borderWidth: {
        sds: 'var(--sds-size-stroke-border)',
      },

      boxShadow: {
        'sds-200': [
          'var(--sds-size-depth-0) var(--sds-size-depth-025) var(--sds-size-depth-100) 0 var(--sds-color-black-200)',
          'var(--sds-size-depth-0) var(--sds-size-depth-025) var(--sds-size-depth-100) 0 var(--sds-color-black-100)',
        ].join(', '),
      },
    },
  },
  plugins: [],
};
