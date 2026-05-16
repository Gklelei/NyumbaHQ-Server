import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';
import type { Linter } from 'eslint';

const config: Linter.Config[] = [
    js.configs.recommended,

    ...tseslint.configs.recommended,

    {
        files: ['**/*.ts'],
        languageOptions: {
            globals: {
                console: 'readonly',
                process: 'readonly',
            },
        },
        plugins: {
            prettier,
        },
        rules: {
            'prettier/prettier': ['error', { singleQuote: true, semi: true }],
        },
    },

    eslintConfigPrettier,
];

export default config;
