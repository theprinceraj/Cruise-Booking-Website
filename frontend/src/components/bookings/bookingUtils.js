const isSameDay = (a, b) =>
    a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export const isToday = (isoDate) => isSameDay(new Date(isoDate), new Date());

/** True from today onwards, in the visitor's own time zone. */
const isTodayOrLater = (isoDate) => new Date(isoDate) >= new Date().setHours(0, 0, 0, 0);

export const isCancelled = ({ paymentStatus, status }) => paymentStatus === "Cancelled" || status === "Cancelled";

/** Short enough to read aloud; the same on the passenger's ticket and the boarding check. */
export const formatReference = (bookingId) => String(bookingId).slice(-8).toUpperCase();

/** Upcoming trips soonest first; past and cancelled ones latest first. */
export const groupBookings = (bookings) => {
    const byDate = [...bookings].sort((a, b) => new Date(a.cruiseDate) - new Date(b.cruiseDate));
    const isUpcoming = (booking) => !isCancelled(booking) && isTodayOrLater(booking.cruiseDate);
    return {
        upcoming: byDate.filter(isUpcoming),
        earlier: byDate.filter((booking) => !isUpcoming(booking)).reverse(),
    };
};
