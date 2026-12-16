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
    // Generated static copy of the site.
    "site/**",
    "dist/**",
  ]),
  {
    // Plain links on purpose: the site is served as static files, one page per URL.
    rules: { "@next/next/no-html-link-for-pages": "off" },
  },
]);

export default eslintConfig;
