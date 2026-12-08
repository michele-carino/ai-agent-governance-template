module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
    jest: true,
  },
  extends: ['eslint:recommended', 'prettier', 'plugin:jest/recommended'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  rules: {
    'no-console': 'off',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    'prefer-const': 'warn',
    'jest/no-disabled-tests': 'warn',
    'jest/no-focused-tests': 'error',
    'jest/no-identical-title': 'error',
    'jest/prefer-to-have-length': 'warn',
    'jest/valid-expect': 'error',
  },
  ignorePatterns: ['node_modules/', 'coverage/', 'test-results/', 'playwright-report/', '*.min.js'],
  overrides: [
    {
      files: ['e2e/**/*.js'],
      rules: {
        'jest/valid-expect': 'off',
        'jest/no-done-callback': 'off',
        'jest/expect-expect': 'off',
      },
    },
  ],
};
