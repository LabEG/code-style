// eslint.config.js
import { defineConfig, globalIgnores } from "eslint/config";
import eslintReact from "@eslint-react/eslint-plugin";
import globals from "globals";
import js from "@eslint/js";
import jsxA11y from "eslint-plugin-jsx-a11y-x";
import reactHooks from "eslint-plugin-react-hooks";
import stylistic from "@stylistic/eslint-plugin";
import tseslint from "typescript-eslint";

/**
 * For Next.js use @next/eslint-plugin-next instead of eslint-config-next to avoid plugin redefine conflicts.
 *
 * Help by links:
 * https://github.com/eslint/eslint/discussions/18304
 */

export default defineConfig([
    globalIgnores(["**/node_modules/**", "**/dist/**"]),

    // Files-only config: declares lintable extensions (notably .jsx) for directory-based linting
    { files: ["**/*.{js,jsx,mjs,cjs,ts,tsx}"] },

    js.configs.all,
    ...tseslint.configs.strict,
    ...tseslint.configs.stylistic,
    stylistic.configs.all,
    eslintReact.configs.all,
    reactHooks.configs.flat.recommended,
    jsxA11y.configs.strict,

    {
        files: ["**/*.{ts,tsx}"],
        extends: [
            ...tseslint.configs.all,
            // Overrides options for restrict-plus-operands, restrict-template-expressions, return-await
            ...tseslint.configs.strictTypeCheckedOnly
        ],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                projectService: true // Resolves tsconfig by file location, no tsconfigRootDir needed
            }
        },
        rules: {
            // Custom options replace defaults entirely, so default selectors are restated
            "@typescript-eslint/naming-convention": [
                "error",
                {
                    selector: "enumMember",
                    format: ["PascalCase"]
                }, // Enum members are PascalCase by TypeScript convention
                {
                    selector: "variable",
                    modifiers: ["destructured"],
                    format: ["camelCase", "UPPER_CASE", "PascalCase"],
                    leadingUnderscore: "allow",
                    trailingUnderscore: "allow"
                },
                {
                    selector: "default",
                    format: ["camelCase"],
                    leadingUnderscore: "allow",
                    trailingUnderscore: "allow"
                },
                {
                    selector: "import",
                    format: ["camelCase", "PascalCase"]
                },
                {
                    selector: "variable",
                    format: ["camelCase", "UPPER_CASE"],
                    leadingUnderscore: "allow",
                    trailingUnderscore: "allow"
                },
                {
                    selector: "typeLike",
                    format: ["PascalCase"]
                }
            ],
            "@typescript-eslint/no-magic-numbers": "off",
            "@typescript-eslint/prefer-readonly-parameter-types": "off", // Wrong immutable undestand
            "@typescript-eslint/no-confusing-void-expression": "off", // More nice
            "@typescript-eslint/no-inferrable-types": "off", // More strict typing
            "@typescript-eslint/parameter-properties": "off" // Needed for DI classes
        }
    },

    {
        files: ["**/*.tsx"],
        rules: {
            // React components are declared as PascalCase variables
            "@typescript-eslint/naming-convention": [
                "error",
                {
                    selector: "enumMember",
                    format: ["PascalCase"]
                }, // Enum members are PascalCase by TypeScript convention
                {
                    selector: "variable",
                    modifiers: ["destructured"],
                    format: ["camelCase", "UPPER_CASE", "PascalCase"],
                    leadingUnderscore: "allow",
                    trailingUnderscore: "allow"
                },
                {
                    selector: "default",
                    format: ["camelCase"],
                    leadingUnderscore: "allow",
                    trailingUnderscore: "allow"
                },
                {
                    selector: "import",
                    format: ["camelCase", "PascalCase"]
                },
                {
                    selector: "variable",
                    format: ["camelCase", "UPPER_CASE", "PascalCase"],
                    leadingUnderscore: "allow",
                    trailingUnderscore: "allow"
                }, // React components are PascalCase
                { selector: "typeLike", format: ["PascalCase"] }
            ]
        }
    },

    {
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.browser,
                ...globals.node
            }
        },
        rules: {

            /**
             * Eslint rules
             */
            "no-magic-numbers": "off", // Conflict with void 0
            "sort-keys": "off", // More nice
            "one-var": ["error", "never"], // More nice
            "no-ternary": "off", // More nice
            "no-void": "off", // Strange rule
            "no-bitwise": "off", // Used in many projects
            "no-inline-comments": "off", // Maybe later?
            "line-comment-position": "off", // Maybe later?


            /**
             * Stylistic rules
             */
            "@stylistic/max-len": [
                "error",
                {
                    code: 140,
                    comments: 140
                }
            ], // More nice, for modern screens
            "@stylistic/padded-blocks": [
                "error",
                {
                    classes: "always",
                    blocks: "never",
                    switches: "never"
                }
            ], // More nice
            "@stylistic/quote-props": ["error", "as-needed"], // More nice
            "@stylistic/multiline-ternary": ["error", "always-multiline"], // More nice
            "@stylistic/operator-linebreak": ["error", "after"], // More nice
            "@stylistic/no-extra-parens": "off", // Conflict with @stylistic/no-confusing-arrow
            "@stylistic/dot-location": ["error", "property"], // More nice
            "@stylistic/indent-binary-ops": ["error", 4] // Other indends in stylistic 4
        }
    }
]);
