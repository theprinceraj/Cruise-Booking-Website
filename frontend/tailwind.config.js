/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,jsx,tsx}"],
    // Dark styles apply only inside a `.dark` section, never from the visitor's system setting.
    darkMode: "selector",
    theme: {
        // A closed palette, sampled from photographs of the boat: night river, roof maroon, lamp gold.
        colors: {
            transparent: "transparent",
            current: "currentColor",
            white: "#ffffff",
            black: "#000000",
            night: { DEFAULT: "#0a0f1c", soft: "#1a2338", line: "#33405c" },
            ink: { DEFAULT: "#151b2b", soft: "#4a5468" },
            mist: { DEFAULT: "#eef1f5", deep: "#dde3eb", line: "#c3ccd8", strong: "#78849a" },
            maroon: { DEFAULT: "#7a1734", deep: "#5c0f26", wash: "#f8e9ed" },
            lamp: { DEFAULT: "#f7b93e", deep: "#dd9a12", wash: "#fdf1d6", ink: "#6b4500" },
            leaf: { DEFAULT: "#1d6b45", wash: "#e0f2e8" },
            alarm: { DEFAULT: "#b3231b", wash: "#fdebe9" },
        },
        fontFamily: {
            sans: ['"Anek Bangla Variable"', "system-ui", "sans-serif"],
            mono: ["ui-monospace", "Consolas", "monospace"],
        },
        extend: {
            maxWidth: { page: "72rem" },
            boxShadow: {
                lift: "0 1px 1px rgb(10 15 28 / 0.04), 0 2px 6px rgb(10 15 28 / 0.05), 0 12px 32px -8px rgb(10 15 28 / 0.12)",
                button: "inset 0 1px 0 rgb(255 255 255 / 0.22), 0 1px 2px rgb(10 15 28 / 0.18), 0 6px 16px -6px rgb(10 15 28 / 0.35)",
                field: "0 1px 2px rgb(10 15 28 / 0.04), 0 2px 8px rgb(10 15 28 / 0.05)",
            },
            transitionTimingFunction: { spring: "cubic-bezier(0.34, 1.4, 0.64, 1)" },
        },
    },
    plugins: [],
};
