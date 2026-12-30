module.exports = {
    root: true,
    env: { browser: true, es2022: true },
    extends: [
        "eslint:recommended",
        "plugin:react/recommended",
        "plugin:react/jsx-runtime",
        "plugin:react-hooks/recommended",
    ],
    ignorePatterns: ["dist"],
    overrides: [{ files: [".eslintrc.cjs"], env: { node: true } }],
    parserOptions: { ecmaVersion: "latest", sourceType: "module" },
    settings: { react: { version: "detect" } },
    plugins: ["react-refresh"],
    rules: {
        // Runtime prop checks were removed in React 19; props are documented with JSDoc instead.
        "react/prop-types": "off",
        "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
    },
};
