module.exports = [
  // Global ignores
  {
    ignores: [".next/**", "node_modules/**", "dist/**", "coverage/**"]
  },
  // Apply to JS/TS files
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      parser: require("@typescript-eslint/parser"),
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: "module",
        ecmaFeatures: { jsx: true }
      }
    },
    plugins: {
      "@typescript-eslint": require("@typescript-eslint/eslint-plugin"),
      "jsx-a11y": require("eslint-plugin-jsx-a11y"),
      react: require("eslint-plugin-react")
    },
    rules: {
      // basic project rules
      "react/react-in-jsx-scope": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
      "jsx-a11y/alt-text": "warn"
    }
  }
];
