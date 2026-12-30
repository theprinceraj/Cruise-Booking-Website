import { useEffect, useState } from "react";
import { getTicketQr } from "../lib/api.js";

const QR_ERROR = "We couldn't load your QR code. Please try again.";

/** The QR code of a paid booking, fetched only when the booking does not already carry one. */
export const useTicketQr = ({ _id: bookingId, qrCode }) => {
    const [fetchedQr, setFetchedQr] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(!qrCode);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        if (qrCode) return undefined;
        const controller = new AbortController();
        getTicketQr(bookingId, controller.signal)
            .then((qr) => {
                setFetchedQr(qr);
                setError(qr ? null : QR_ERROR);
                setIsLoading(false);
            })
            .catch((failure) => {
                if (controller.signal.aborted) return;
                setError(failure.status === 0 ? failure.message : QR_ERROR);
                setIsLoading(false);
            });
        return () => controller.abort();
    }, [bookingId, qrCode, attempt]);

    // The last error stays up while retrying, so the button the visitor just pressed keeps focus.
    const retry = () => {
        setIsLoading(true);
        setAttempt((current) => current + 1);
    };

    return { qr: qrCode || fetchedQr, error, isLoading, retry };
};
