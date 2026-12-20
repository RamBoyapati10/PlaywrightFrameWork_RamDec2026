const js = require('@eslint/js');
const tseslint = require('typescript-eslint');

module.exports = tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { ignores: ['node_modules/**', 'reports/**', 'test-results/**', '.features-gen/**', 'dist/**'] },
  {
    languageOptions: { globals: { require: 'readonly', module: 'readonly' } },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      'no-undef': 'off',
      'no-empty-pattern': 'off',
    },
  },
);
