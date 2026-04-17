import { defineConfig } from "eslint/config";
import html from "eslint-plugin-html";
import globals from "globals";
import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

export default defineConfig([{
    extends: compat.extends("eslint:recommended"),

    plugins: {
        html,
    },

    languageOptions: {
        globals: {
            ...globals.browser,
        },

        ecmaVersion: 2015,
        sourceType: "module",
    },

    rules: {
        "no-redeclare": "off",
        "no-undef": "off",
        "no-unused-vars": "off",
    },
}, {
    files: ["**/*.html"],

    plugins: {
        html,
    },
}]);