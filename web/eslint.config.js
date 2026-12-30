/**
 * ESLint-Flat-Config (B06.2, ANFORDERUNGEN.md §S4): angular-eslint 22.9.0,
 * recommended + template-recommended. Bewusst keine typbewussten Regeln —
 * die Recommended-Sammlung läuft ohne `parserOptions.project` und bleibt
 * damit schnell und ohne tsconfig-Kopplung. Gecellt wird vor `ng build`
 * im `task test`-Gate (Taskfile.yml).
 */

const angular = require('angular-eslint');

// Die premade Configs tragen kein `files`-Pattern (sie gelten dann für ALLE
// Dateien — auch eslint.config.js würde dann auf dem Template-Parser kippen).
// Deshalb die Ziel-Dateitypen hier selbst zuordnen.
const mitDateien = (configs, files) => configs.map((config) => ({ ...config, files }));

module.exports = [
  ...mitDateien(angular.configs.tsRecommended, ['**/*.ts']),
  ...mitDateien(angular.configs.templateRecommended, ['**/*.html']),
  {
    // Artefakte und Test-Output gehören nicht ins Lint.
    ignores: ['dist/**', 'test-results/**', '.angular/**', 'coverage/**'],
  },
];
