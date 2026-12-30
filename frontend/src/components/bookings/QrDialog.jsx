import { motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef } from "react";
import { useTicketQr } from "../../hooks/useTicketQr.js";
import { formatDate, formatPassengerCount } from "../../lib/format.js";
import Alert from "../ui/Alert.jsx";
import Button from "../ui/Button.jsx";
import Spinner from "../ui/Spinner.jsx";

const SPRING = { type: "spring", duration: 0.45, bounce: 0.22 };

/** Where the dialog starts from: shrunk onto the button that opened it. */
const collapsedOnto = ({ left, top, width, height }) => ({
    x: left + width / 2 - window.innerWidth / 2,
    y: top + height / 2 - window.innerHeight / 2,
    scale: 0.3,
    opacity: 0,
});

/**
 * Mount to open. The browser traps focus and returns it to the opening button on close.
 *
 * @param {{ booking: object, originRect: DOMRect, onClose: () => void }} props
 */
export default function QrDialog({ booking, originRect, onClose }) {
    const dialogRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();
    const titleId = useId();
    const { qr, error, isLoading, retry } = useTicketQr(booking);

    useEffect(() => {
        if (!dialogRef.current.open) dialogRef.current.showModal();
    }, []);

    const close = () => dialogRef.current.close();
    const closeOnBackdrop = (event) => {
        if (event.target === dialogRef.current) close();
    };

    return (
        <motion.dialog
            ref={dialogRef}
            initial={prefersReducedMotion ? false : collapsedOnto(originRect)}
            animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            transition={SPRING}
            aria-labelledby={titleId}
            onClose={onClose}
            onClick={closeOnBackdrop}
            className="w-[calc(100%-2rem)] max-w-md rounded-3xl bg-white p-0 shadow-lift text-ink backdrop:bg-night/80">
            <div className="p-5 sm:p-6">
                <h2 id={titleId} className="text-2xl font-extrabold leading-tight">
                    {formatDate(booking.cruiseDate)}
                </h2>
                <p>{formatPassengerCount(booking.numberOfPassengers)}. Show this code when you board.</p>

                <div className="my-4">
                    {qr && (
                        <img
                            src={qr}
                            alt="QR code for this ticket"
                            className="mx-auto aspect-square w-full max-w-[min(100%,60vh)] [image-rendering:pixelated]"
                        />
                    )}
                    {!qr && error && (
                        <>
                            <Alert tone="error">{error}</Alert>
                            <Button className="mt-4 w-full" isBusy={isLoading} busyLabel="Loading QR code" onClick={retry}>
                                Try again
                            </Button>
                        </>
                    )}
                    {!qr && !error && (
                        <p role="status" className="flex aspect-square items-center justify-center gap-3 text-ink-soft">
                            <Spinner />
                            Loading QR code…
                        </p>
                    )}
                </div>

                <Button variant="outline" className="w-full" onClick={close}>
                    Close
                </Button>
            </div>
        </motion.dialog>
    );
}
