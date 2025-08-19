import { fixupPluginRules } from "@eslint/compat";

import tseslint from 'typescript-eslint';
import eslint from '@eslint/js';

import reactPlugin from "eslint-plugin-react";
import globals from "globals";

import reactHooks from "eslint-plugin-react-hooks";

export default tseslint.config(
  {
    ignores: [
      "eslint.config.mjs",
      '**/*.js',
      "**/*.test.ts",
      "**/.tests/**",
      "src/packages/tempDev/webpack.config.js",
      "__generated__/**",
      "**/*.gen.ts"
    ],
  },
  eslint.configs.recommended,
  {
    rules: {
      "curly": "error",
      "eqeqeq": ["error", "smart"],
      "no-console": "warn",
      "require-await": "error",
      "prefer-const": "warn",
      "no-return-assign": "error",
      "no-sequences": "error",
      "object-shorthand": "warn",
      "no-throw-literal": "off",
      "no-empty": "off"
    }
  },
  tseslint.configs.recommendedTypeChecked,
  tseslint.configs.stylistic,
  {
    rules: {
      "@typescript-eslint/array-type": ["error", { default: "array-simple", readonly: "generic" }],
      "@typescript-eslint/no-unused-vars": ["warn", { caughtErrorsIgnorePattern: "." }],
      "@typescript-eslint/no-unsafe-return": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-floating-promises": "off",
      "@typescript-eslint/no-unsafe-argument": "off",
      "@typescript-eslint/only-throw-error": "off",
      "@typescript-eslint/no-misused-promises": "off",
      "@typescript-eslint/restrict-template-expressions": "off",
      "@typescript-eslint/no-unsafe-enum-comparison": "off",
      "@typescript-eslint/consistent-type-definitions": "off",
      "@typescript-eslint/no-empty-function": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
    }
  },
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    ...reactPlugin.configs.flat.recommended,
    languageOptions: {
      ...reactPlugin.configs.flat.recommended.languageOptions,
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      ...reactPlugin.configs.flat.recommended.rules,
      "react/hook-use-state": ["warn", { "allowDestructuredState": true }],
      "react/jsx-boolean-value": "warn",
      "react/jsx-no-useless-fragment": ["warn", { allowExpressions: true }],
      "react/no-object-type-as-default-prop": "error",
      "react/prop-types": "off",
      "react/no-unescaped-entities": "off"
    }
  },
  {
      plugins: {
          "react-hooks": fixupPluginRules(reactHooks),
      },
      rules: {
          ...reactHooks.configs.recommended.rules,
      },
  }
);
