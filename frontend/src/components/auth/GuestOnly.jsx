import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import PageLoader from "../ui/PageLoader.jsx";

/**
 * For pages that make no sense once logged in. Also what moves people on after a successful login:
 * marking them logged in is enough, so there is only ever one redirect.
 */
export default function GuestOnly({ children }) {
    const { isChecking, isLoggedIn } = useAuth();
    const { state } = useLocation();

    if (isChecking) return <PageLoader label="Checking your login" />;
    if (isLoggedIn) return <Navigate to={state?.from ?? "/"} replace />;
    return children;
}
