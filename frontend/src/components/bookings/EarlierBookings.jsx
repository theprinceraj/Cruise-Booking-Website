import { formatDate, formatPassengerCount, formatRupees } from "../../lib/format.js";
import StatusChip from "../ui/StatusChip.jsx";
import { isCancelled } from "./bookingUtils.js";

export default function EarlierBookings({ bookings }) {
    return (
        <ul className="divide-y divide-mist-deep rounded-3xl bg-white px-5 py-1.5 shadow-field sm:px-6">
            {bookings.map((booking) => (
                <li
                    key={booking._id}
                    className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 py-3.5">
                    <div>
                        <h3 className="font-bold">{formatDate(booking.cruiseDate)}</h3>
                        <p className="text-base text-ink-soft">
                            {formatPassengerCount(booking.numberOfPassengers)}, {formatRupees(booking.totalCost)}
                        </p>
                    </div>
                    <StatusChip status={isCancelled(booking) ? "Cancelled" : booking.paymentStatus} />
                </li>
            ))}
        </ul>
    );
}
