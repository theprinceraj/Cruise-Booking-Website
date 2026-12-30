import { useRef } from "react";
import BookingList from "../components/bookings/BookingList.jsx";
import TicketSkeleton from "../components/bookings/TicketSkeleton.jsx";
import AccountDetails from "../components/profile/AccountDetails.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import { useMyBookings } from "../hooks/useMyBookings.js";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Profile() {
    usePageTitle("My bookings");
    const headingRef = useRef(null);
    const { profile, bookings, error, retry } = useMyBookings();

    const handleRetry = () => {
        // The button is about to disappear; keep keyboard users in place.
        headingRef.current.focus();
        retry();
    };

    return (
        <div className="mx-auto max-w-page px-4 py-10 sm:px-6 lg:py-16">
            <h1 ref={headingRef} tabIndex={-1} className="signboard text-4xl outline-none sm:text-5xl">
                My bookings
            </h1>
            <div className="mt-8 grid gap-14 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12">
                <div className="min-w-0">
                    {error && (
                        <>
                            <Alert tone="error">{error}</Alert>
                            <Button className="mt-4" onClick={handleRetry}>
                                Try again
                            </Button>
                        </>
                    )}
                    {!error && !bookings && (
                        <div role="status" className="space-y-5">
                            <span className="sr-only">Loading your bookings…</span>
                            <TicketSkeleton />
                            <TicketSkeleton />
                        </div>
                    )}
                    {!error && bookings && <BookingList bookings={bookings} />}
                </div>
                <AccountDetails profile={profile} />
            </div>
        </div>
    );
}
