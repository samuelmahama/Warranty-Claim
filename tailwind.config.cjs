module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a',
        'primary-light': '#1e293b',
        secondary: '#14b8a6',
        'secondary-dark': '#0d9488',
        accent: '#f59e0b',
        'on-primary': '#ffffff',
        surface: '#f8fafc',
        'on-surface': '#0f172a',
        'on-surface-variant': '#475569',
        'outline-variant': '#e2e8f0',
        background: '#ffffff',
        'banner-orange': '#FF6100'
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px'
      },
      spacing: {
        gutter: '24px',
        'stack-md': '24px',
        'stack-lg': '48px',
        'margin-mobile': '16px',
        'container-max': '1280px',
        'margin-desktop': '40px',
        'stack-sm': '12px',
        base: '8px'
      },
      fontFamily: {
        'headline-lg': ['Inter'],
        'body-md': ['Inter'],
        'display-lg': ['Inter'],
        'headline-md': ['Inter'],
        'label-md': ['Inter']
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.02em', fontWeight: '800' }],
        'headline-lg': ['32px', { lineHeight: '40px', letterSpacing: '-0.01em', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'label-md': ['14px', { lineHeight: '20px', letterSpacing: '0.01em', fontWeight: '600' }]
      }
    }
  },
  plugins: []
};
