import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
    const { VITE_BACKEND_BASE_URL } = loadEnv(mode, ".");

    return {
        plugins: [react()],
        server: {
            // Same-origin API calls in development, as in production.
            proxy: {
                "/api": { target: VITE_BACKEND_BASE_URL || "http://localhost:3000", changeOrigin: true },
            },
        },
    };
});
