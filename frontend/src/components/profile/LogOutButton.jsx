import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { logOut } from "../../lib/api.js";
import { clearDraft } from "../booking/bookingDraft.js";
import { toast } from "../rareui/toast.tsx";
import Alert from "../ui/Alert.jsx";
import Button from "../ui/Button.jsx";

// The server's answers when there is no session left to end.
const ALREADY_LOGGED_OUT = [400, 401];

export default function LogOutButton() {
    const [isBusy, setIsBusy] = useState(false);
    const [error, setError] = useState(null);
    const { markLoggedOut } = useAuth();
    const navigate = useNavigate();

    const handleLogOut = async () => {
        setIsBusy(true);
        setError(null);
        try {
            await logOut();
        } catch (failure) {
            if (!ALREADY_LOGGED_OUT.includes(failure.status)) {
                setError(`You are still logged in. ${failure.message}`);
                setIsBusy(false);
                return;
            }
        }
        // The next person on this device should not see these passengers.
        clearDraft();
        // Leave first: once logged out, PrivateRoute would send this page to /login.
        await navigate("/");
        markLoggedOut();
        toast.success("You are logged out");
    };

    return (
        <div>
            <Button variant="outline" className="w-full" isBusy={isBusy} busyLabel="Logging out" onClick={handleLogOut}>
                Log out
            </Button>
            {error && (
                <Alert tone="error" className="mt-4">
                    {error}
                </Alert>
            )}
        </div>
    );
}
