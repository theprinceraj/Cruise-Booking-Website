import { useState } from "react";
import { formatDate, formatPassengerCount, formatRupees } from "../../lib/format.js";
import Button from "../ui/Button.jsx";
import StatusChip from "../ui/StatusChip.jsx";
import Ticket from "../ui/Ticket.jsx";
import { formatReference } from "./bookingUtils.js";
import QrDialog from "./QrDialog.jsx";

/** An upcoming trip. */
export default function BookingTicket({ booking }) {
    // Where the QR code opens from; null while it is closed.
    const [qrOrigin, setQrOrigin] = useState(null);
    const { _id, cruiseDate, numberOfPassengers, passengerDetails, totalCost, paymentStatus } = booking;

    return (
        <Ticket
            stub={
                <div className="flex h-full flex-col gap-5">
                    <div>
                        <p className="text-3xl font-extrabold leading-tight">{formatRupees(totalCost)}</p>
                        <p>{formatPassengerCount(numberOfPassengers)}</p>
                        <p className="text-base text-ink-soft">Ref. {formatReference(_id)}</p>
                    </div>
                    {paymentStatus === "Paid" && (
                        <Button
                            className="mt-auto w-full px-3"
                            onClick={(event) => setQrOrigin(event.currentTarget.getBoundingClientRect())}>
                            Show QR code
                        </Button>
                    )}
                </div>
            }>
            <h3 className="text-3xl font-extrabold leading-tight">{formatDate(cruiseDate)}</h3>
            <div className="mt-2">
                <StatusChip status={paymentStatus} />
            </div>
            <ul aria-label="Passengers" className="mt-5">
                {passengerDetails.map(({ _id: passengerId, name }) => (
                    <li key={passengerId} className="break-words">
                        {name}
                    </li>
                ))}
            </ul>
            {qrOrigin && <QrDialog booking={booking} originRect={qrOrigin} onClose={() => setQrOrigin(null)} />}
        </Ticket>
    );
}
