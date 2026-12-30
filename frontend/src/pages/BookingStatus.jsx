import { useRef } from "react";
import { useParams } from "react-router-dom";
import CheckedTicket from "../components/bookings/CheckedTicket.jsx";
import TicketSkeleton from "../components/bookings/TicketSkeleton.jsx";
import TicketVerdict from "../components/bookings/TicketVerdict.jsx";
import Button from "../components/ui/Button.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { useTicketCheck } from "../hooks/useTicketCheck.js";

const RETRYABLE = ["unverified", "offline"];

/** Public page opened by scanning a ticket's QR code at boarding. */
export default function BookingStatus() {
    usePageTitle("Ticket check");
    const { token } = useParams();
    const verdictRef = useRef(null);
    const { status, booking, retry } = useTicketCheck(token);

    const handleRetry = () => {
        // The button is about to disappear; move focus to where the answer will show.
        verdictRef.current.focus();
        retry();
    };

    return (
        <>
            <TicketVerdict ref={verdictRef} status={status} />
            {/* Pulled up so the ticket sits over the edge of the verdict. */}
            <div className="relative mx-auto -mt-7 max-w-page px-4 pb-10 sm:-mt-10 sm:px-6 sm:pb-16">
                {status === "checking" && <TicketSkeleton className="max-w-3xl" />}
                {booking && <CheckedTicket booking={booking} />}
                {RETRYABLE.includes(status) && (
                    <Button className="mt-12 px-8 text-xl max-sm:w-full sm:mt-16" onClick={handleRetry}>
                        Try again
                    </Button>
                )}
            </div>
        </>
    );
}
