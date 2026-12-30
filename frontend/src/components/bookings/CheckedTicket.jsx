import { formatDate, formatPassengerCount, formatRupees } from "../../lib/format.js";
import Ticket from "../ui/Ticket.jsx";
import { formatReference } from "./bookingUtils.js";

/** A verified booking, laid out for checking people aboard. */
export default function CheckedTicket({ booking }) {
    const { bookingId, cruiseDate, bookingDate, numberOfPassengers, passengerDetails, totalCost } = booking;
    const facts = [
        { label: "Total", value: formatRupees(totalCost) },
        { label: "Booked on", value: formatDate(bookingDate) },
        { label: "Reference", value: formatReference(bookingId) },
    ];

    return (
        <Ticket
            as="section"
            className="max-w-3xl"
            stub={
                <dl className="space-y-3">
                    {facts.map(({ label, value }) => (
                        <div key={label}>
                            <dt className="text-base text-ink-soft">{label}</dt>
                            <dd className="font-bold">{value}</dd>
                        </div>
                    ))}
                </dl>
            }>
            <h2 className="text-3xl font-extrabold leading-tight">{formatDate(cruiseDate)}</h2>
            <p className="mt-1 text-2xl font-bold">{formatPassengerCount(numberOfPassengers)}</p>
            <ul aria-label="Passengers" className="mt-4 border-b border-mist-line text-xl">
                {passengerDetails.map(({ _id, name, age }) => (
                    <li key={_id} className="flex justify-between gap-4 border-t border-mist-line py-2.5">
                        <span className="min-w-0 break-words font-semibold">{name}</span>
                        <span className="shrink-0">Age {age}</span>
                    </li>
                ))}
            </ul>
        </Ticket>
    );
}
