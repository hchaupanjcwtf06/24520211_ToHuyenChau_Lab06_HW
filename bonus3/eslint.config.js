import js from '@eslint/js';
import ts from 'typescript-eslint';
export default ts.config({ignores:['node_modules/**','dist/**','.local/**']},js.configs.recommended,...ts.configs.recommended,{files:['**/*.{mjs,js}'],languageOptions:{globals:{process:'readonly',URL:'readonly',console:'readonly',Buffer:'readonly',fetch:'readonly',setTimeout:'readonly',clearTimeout:'readonly',document:'readonly'}}});
