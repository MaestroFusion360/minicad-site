import js from "@eslint/js";
import globals from "globals";

export default [
  {
    files: [
      "site.js",
      "docs.js",
      "scripts/*.mjs",
      "tests/*.mjs",
      "*.config.mjs",
    ],
    rules: js.configs.recommended.rules,
    languageOptions: { ecmaVersion: "latest" },
  },
  {
    files: ["site.js", "docs.js"],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["*.config.mjs", "scripts/*.mjs", "tests/*.mjs"],
    languageOptions: { globals: globals.node },
  },
];
