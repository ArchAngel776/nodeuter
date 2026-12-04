import js from "@eslint/js"
import tsPlugin from "@typescript-eslint/eslint-plugin"
import globals from "globals"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig([
  globalIgnores(["**/dist/**", "**/node_modules/**", "**/.yarn/**"]),
  {
    files: ["**/*.{js,cjs,mjs,ts}"],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.node
    }
  },
  {
    files: ["**/*.ts"],
    extends: [tsPlugin.configs["flat/recommended-type-checked"]],
    languageOptions: {
      sourceType: "module",
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: import.meta.dirname
      }
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-unused-vars": ["error", {
        argsIgnorePattern: "^_",
        varsIgnorePattern: "^_"
      }]
    }
  }
])
