import { useCallback, useEffect, useMemo, useState } from "react";
import { getSessionStatus } from "../lib/api.js";
import { AuthContext } from "./authContext.js";

export function AuthProvider({ children }) {
    // "checking" until the server answers, so a refresh never bounces a logged-in user to the login page.
    const [status, setStatus] = useState("checking");

    useEffect(() => {
        const controller = new AbortController();
        getSessionStatus(controller.signal)
            .then(({ isLoggedIn }) => setStatus(isLoggedIn ? "loggedIn" : "loggedOut"))
            .catch((error) => {
                if (error.name !== "AbortError") setStatus("loggedOut");
            });
        return () => controller.abort();
    }, []);

    const markLoggedIn = useCallback(() => setStatus("loggedIn"), []);
    const markLoggedOut = useCallback(() => setStatus("loggedOut"), []);

    const value = useMemo(
        () => ({
            isChecking: status === "checking",
            isLoggedIn: status === "loggedIn",
            markLoggedIn,
            markLoggedOut,
        }),
        [status, markLoggedIn, markLoggedOut]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
