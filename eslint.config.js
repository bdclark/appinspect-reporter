import tseslint from "@typescript-eslint/eslint-plugin";
import tsparser from "@typescript-eslint/parser";
import pluginReact from "eslint-plugin-react";
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';

export default [
  {
    files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"],
    ignores: [
      "dist/**/*"
    ],

    languageOptions: { 
      parser: tsparser,
      sourceType: "module"
     },

    plugins: {
      "@typescript-eslint": tseslint,
      react: pluginReact,
      prettier: prettierPlugin
    },
    
    rules: {
      ...tseslint.configs.recommended.rules,
      ...pluginReact.configs.flat.recommended.rules,
      ...prettierConfig.rules,
      "no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
      "react/react-in-jsx-scope": "off"
    },

    settings: {
      react: {
        version: "detect"
      }
    }
  },
];