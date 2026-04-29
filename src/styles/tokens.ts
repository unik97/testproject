// Figma에서 추출된 디자인 토큰 (Primitives / Semantic 2-tier 분리)

export const primitives = {
  colors: {
    white: '#ffffff',
    gray: {
      100: '#f5f5f5', // --sds-color-background-default-secondary
      300: '#d9d9d9', // --sds-color-border-default-default
      900: '#1e1e1e', // --sds-color-text-default-default
    },
    amber: {
      50: '#fffbeb',  // --sds-color-background-warning-tertiary
      100: '#fff1c2', // --sds-color-background-warning-secondary
      600: '#bf6a02', // --sds-color-border-warning-tertiary
      800: '#682d03', // --sds-color-icon-warning-on-warning-secondary, --sds-color-text-warning-on-warning-secondary
      900: '#522504', // --sds-color-border-warning-default, --sds-color-text-warning-on-warning-tertiary
    },
    black: {
      100: '#0c0c0d0d', // Drop Shadow 100 alpha
      200: '#0c0c0d1a', // Drop Shadow 200 alpha
    }
  },
  spacing: {
    200: '8px',
    300: '12px',
    400: '16px',
    800: '32px',
    1600: '64px',
    paddingXl: '24px',
  },
  radius: {
    200: '8px',
    400: '16px',
    xl: '24px',
    full: '9999px',
  },
  typography: {
    fontFamily: {
      sans: 'Inter, sans-serif',
      mono: '"Roboto Mono", monospace',
    },
    fontSize: {
      sm: '14px',
      base: '16px',
      md: '20px',
      lg: '24px',
      xl: '32px',
      '2xl': '48px',
      hero: '72px',
    },
    fontWeight: {
      regular: '400',
      semibold: '600',
      bold: '700',
    }
  }
} as const;

export const semantic = {
  colors: {
    background: {
      default: primitives.colors.white,
      secondary: primitives.colors.gray[100],
      warning: {
        secondary: primitives.colors.amber[100],
        tertiary: primitives.colors.amber[50],
      }
    },
    text: {
      default: primitives.colors.gray[900],
      warning: {
        onSecondary: primitives.colors.amber[800],
        onTertiary: primitives.colors.amber[900],
      }
    },
    border: {
      default: primitives.colors.gray[300],
      warning: {
        default: primitives.colors.amber[900],
        tertiary: primitives.colors.amber[600],
      }
    },
    icon: {
      warning: {
        onSecondary: primitives.colors.amber[800],
      }
    }
  },
  shadow: {
    color100: primitives.colors.black[100],
    color200: primitives.colors.black[200],
  }
} as const;
