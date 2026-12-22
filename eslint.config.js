const js = require('@eslint/js');
const globals = require('globals');
const react = require('eslint-plugin-react');
const prettier = require('eslint-config-prettier');

module.exports = [
  { ignores: ['public/**', '.cache/**', 'node_modules/**'] },
  js.configs.recommended,
  react.configs.flat.recommended,
  prettier,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.node },
    },
    settings: { react: { version: 'detect' } },
    rules: {
      'react/prop-types': 'warn',
      'react/react-in-jsx-scope': 'off',
    },
  },
];
