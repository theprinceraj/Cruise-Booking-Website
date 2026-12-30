import { Navigate, useLocation } from "react-router-dom";
import PageLoader from "../components/ui/PageLoader.jsx";
import { useAuth } from "../hooks/useAuth.js";

/** Sends logged-out visitors to log in, then back to the page they asked for. */
export default function PrivateRoute({ children }) {
    const { isChecking, isLoggedIn } = useAuth();
    const location = useLocation();

    if (isChecking) return <PageLoader label="Checking your login" />;
    if (!isLoggedIn) {
        return <Navigate to="/login" replace state={{ from: location.pathname, notice: "Log in to see this page." }} />;
    }
    return children;
}
