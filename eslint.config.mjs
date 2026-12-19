import bivrotha from "@bivrotha/eslint-plugin";
import parser from "@typescript-eslint/parser";

// Client components are checked for secrets (the server SDK belongs in app/api); every track() call
// is checked against ./schemas, the tracking plan.
export default [
  { files: ["app/**/*.{ts,tsx}"], languageOptions: { parser } },
  bivrotha.configs.recommended,
  { rules: { "bivrotha/known-event": ["error", { schemas: "./schemas" }] } },
];
