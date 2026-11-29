import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "generate_plans.js",
  ]),
  // Custom rules to silence non-critical warnings
  {
    rules: {
      // Allow <img> elements (dynamic src from API requires unoptimized images)
      "@next/next/no-img-element": "off",
      "@next/next/no-html-link-for-pages": "off",
      // Disable exhaustive-deps (fetchContacts pattern is intentional)
      "react-hooks/exhaustive-deps": "off",
      // Allow unused vars (imports for future use are acceptable)
      "@typescript-eslint/no-unused-vars": "off",
      "no-unused-vars": "off",
      "react-hooks/set-state-in-effect": "off",
    },
  },
]);

export default eslintConfig;
