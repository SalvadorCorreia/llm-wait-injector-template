import js from "@eslint/js";
import globals from "globals";

export default [
  {
    // core/ is linted in its own repository.
    ignores: ["node_modules/", "web-ext-artifacts/", "core/"],
  },
  js.configs.recommended,
  {
    // Extension code: classic scripts that share globals through `window`.
    files: ["menu/**/*.js", "payload/**/*.js"],
    languageOptions: {
      sourceType: "script",
      globals: {
        ...globals.browser,
        ...globals.webextensions,
      },
    },
  },
  {
    files: ["*.config.js", "web-ext-config.mjs"],
    languageOptions: {
      sourceType: "module",
      globals: {
        ...globals.node,
      },
    },
  },
];
