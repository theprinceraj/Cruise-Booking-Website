import { useEffect, useState } from "react";
import { ApiError, verifyTicket } from "../lib/api.js";
import { isToday } from "../components/bookings/bookingUtils.js";

// Signal at the boarding point can be poor. Better to say so than to spin forever.
const TIMEOUT_MS = 15000;

const readResult = ({ verificationStatus, details }) => {
    if (!verificationStatus) return { status: "unpaid" };
    return { status: isToday(details.cruiseDate) ? "valid" : "otherDay", booking: details };
};

const readFailure = (error) => {
    if (error.name === "TimeoutError") return { status: "offline" };
    if (!(error instanceof ApiError)) return { status: "unverified" };
    if (error.status === 0) return { status: "offline" };
    // The server answers 500 for a forged or damaged code, but also when it is broken itself.
    return { status: error.status >= 400 && error.status < 500 ? "invalid" : "unverified" };
};

/**
 * Checks a scanned ticket.
 *
 * @returns {{ status: "checking" | "valid" | "otherDay" | "unpaid" | "invalid" | "unverified" | "offline",
 *   booking?: object, retry: () => void }}
 */
export const useTicketCheck = (token) => {
    const [attempt, setAttempt] = useState(0);
    const [result, setResult] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        let isStale = false;
        const timer = setTimeout(() => controller.abort(new DOMException("Timed out", "TimeoutError")), TIMEOUT_MS);

        verifyTicket(token, controller.signal)
            .then(readResult)
            .catch(readFailure)
            .then((outcome) => {
                clearTimeout(timer);
                if (!isStale) setResult({ ...outcome, token, attempt });
            });

        return () => {
            isStale = true;
            clearTimeout(timer);
            controller.abort();
        };
    }, [token, attempt]);

    const retry = () => setAttempt((current) => current + 1);

    // A result for another token or an earlier attempt must never be shown as this ticket's answer.
    const isCurrent = result?.token === token && result.attempt === attempt;
    return isCurrent ? { status: result.status, booking: result.booking, retry } : { status: "checking", retry };
};
