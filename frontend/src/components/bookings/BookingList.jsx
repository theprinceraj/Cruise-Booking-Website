import Button from "../ui/Button.jsx";
import BookingTicket from "./BookingTicket.jsx";
import { groupBookings } from "./bookingUtils.js";
import EarlierBookings from "./EarlierBookings.jsx";

function NoBookings() {
    return (
        <>
            <h2 className="text-2xl font-bold">No bookings yet</h2>
            <p className="mt-1 max-w-[42ch] text-ink-soft">Pick a date, add your passengers, and your ticket will show up here.</p>
            <Button to="/booking" className="mt-6">
                Book a cruise
            </Button>
        </>
    );
}

export default function BookingList({ bookings }) {
    if (bookings.length === 0) return <NoBookings />;

    const { upcoming, earlier } = groupBookings(bookings);
    return (
        <div className="space-y-12">
            <section aria-labelledby="upcoming-title">
                <h2 id="upcoming-title" className="text-2xl font-bold">
                    Upcoming
                </h2>
                {upcoming.length > 0 ? (
                    <ul className="mt-4 space-y-5">
                        {upcoming.map((booking) => (
                            <li key={booking._id}>
                                <BookingTicket booking={booking} />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <>
                        <p className="mt-1 text-ink-soft">You have no trips coming up.</p>
                        <Button to="/booking" className="mt-4">
                            Book a cruise
                        </Button>
                    </>
                )}
            </section>
            {earlier.length > 0 && (
                <section aria-labelledby="earlier-title">
                    <h2 id="earlier-title" className="mb-3 text-2xl font-bold">
                        Past and cancelled
                    </h2>
                    <EarlierBookings bookings={earlier} />
                </section>
            )}
        </div>
    );
}
