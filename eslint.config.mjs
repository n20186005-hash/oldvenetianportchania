import nextVitals from 'eslint-config-next/core-web-vitals';

export default [
  ...nextVitals,
  {
    // Keep warnings for the existing mount-time localStorage reads.
    files: ['src/**/CookieSettingsClient.tsx', 'src/components/ThemeToggle.tsx'],
    rules: {
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
];
