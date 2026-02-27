module.exports = {
  extends: ['../../.eslintrc.js'],

  parserOptions: {
    tsconfigRootDir: __dirname,
  },

  overrides: [
    {
      files: ['snap.config.ts'],
      extends: ['@metamask/eslint-config-nodejs'],
    },
    {
      files: ['*.ts', '*.tsx'],
      extends: ['@metamask/eslint-config-typescript'],
      rules: {
        'valid-jsdoc': 'off',
        'jsdoc/require-description': 'off',
        'jsdoc/require-returns': 'off',
        'jsdoc/require-param-description': 'off',
        'jsdoc/match-description': 'off',
        // This allows importing the `Text` JSX component.
        '@typescript-eslint/no-shadow': [
          'error',
          {
            allow: ['Text'],
          },
        ],
        // Warn against using console methods directly - use logger instead
        // console.log/info/debug/trace are stripped from production builds
        // but it's better to use the logger utility for consistency
        'no-console': [
          'warn',
          {
            allow: ['error', 'warn'],
          },
        ],
      },
    },
    {
      files: ['*.test.ts', '*.test.tsx'],
      extends: ['@metamask/eslint-config-jest'],
      rules: {
        '@typescript-eslint/no-shadow': [
          'error',
          { allow: ['describe', 'expect', 'it'] },
        ],
        '@typescript-eslint/unbound-method': 'off',
        // Allow console in tests
        'no-console': 'off',
      },
    },

    {
      files: ['*.ts'],
      rules: {
        'import/no-nodejs-modules': 'off',
      },
    },
  ],

  ignorePatterns: [
    '!.eslintrc.js',
    'dist/',
    '**/test',
    '.nyc_output/',
    'coverage/',
  ],
};
