// Lint config: ESLint recommended rules; Node ESM for the server, browser globals
// for the client-side editor/studio scripts. Run with `npx eslint .`
// (eslint, @eslint/js and globals are not dependencies; install ad hoc).
import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['node_modules/**', 'dist/**', 'public/**'] },
  js.configs.recommended,
  { languageOptions: { ecmaVersion: 2023, sourceType: 'module', globals: { ...globals.node } } },
  {
    files: ['src/editor/**', 'src/studio/**', 'src/demo/*.js', 'src/demo/views/**', 'src/demo/shims/**', 'src/rasterize.js'],
    languageOptions: { globals: { ...globals.browser, fabric: 'readonly', __PB_BASE__: 'readonly', __PB_BACKDROP_SKIP__: 'readonly' } },
  },
];
