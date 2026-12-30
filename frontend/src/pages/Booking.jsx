import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "motion/react";
import BookingConfirmation from "../components/booking/BookingConfirmation.jsx";
import BookingForm from "../components/booking/BookingForm.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Booking() {
    const [booked, setBooked] = useState(null);
    const headingRef = useRef(null);
    const title = booked ? "Your booking is saved" : "Book your cruise";
    usePageTitle(title);

    // Swaps the form for the confirmation, or back, and starts the reader at the top of it.
    const showView = (booking) => {
        flushSync(() => setBooked(booking));
        headingRef.current.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "instant" });
    };

    return (
        <div className="mx-auto max-w-page lg:pb-20">
            <h1
                ref={headingRef}
                tabIndex={-1}
                className="signboard px-4 pb-6 pt-10 text-4xl outline-none sm:px-6 sm:text-5xl lg:pt-14">
                {title}
            </h1>
            <MotionConfig reducedMotion="user">
                {booked ? (
                    <BookingConfirmation booking={booked} onBookAnother={() => showView(null)} />
                ) : (
                    <div className="lg:px-6">
                        <BookingForm onBooked={showView} />
                    </div>
                )}
            </MotionConfig>
        </div>
    );
}
