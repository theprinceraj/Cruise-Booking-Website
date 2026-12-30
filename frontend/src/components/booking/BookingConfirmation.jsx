import { motion } from "motion/react";
import { formatDate, formatPassengerCount, formatRupees } from "../../lib/format.js";
import Button from "../ui/Button.jsx";
import StatusChip from "../ui/StatusChip.jsx";
import Ticket from "../ui/Ticket.jsx";
import { ENTER_SPRING } from "./transitions.js";

export default function BookingConfirmation({ booking, onBookAnother }) {
    const { cruiseDate, numberOfPassengers, passengerDetails, totalCost, paymentStatus } = booking;

    return (
        <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={ENTER_SPRING}
            className="max-w-3xl px-4 pb-16 sm:px-6">
            <Ticket
                stub={
                    <div className="flex h-full flex-col items-start justify-between gap-4">
                        <div>
                            <p className="text-base text-ink-soft">Total</p>
                            <p className="signboard text-4xl">{formatRupees(totalCost)}</p>
                        </div>
                        <StatusChip status={paymentStatus} />
                    </div>
                }>
                <p className="text-base text-ink-soft">Date</p>
                <p className="signboard text-3xl">{formatDate(cruiseDate)}</p>
                <p className="mt-6 text-base text-ink-soft">{formatPassengerCount(numberOfPassengers)}</p>
                <ul className="font-semibold">
                    {passengerDetails.map(({ name }, index) => (
                        <li key={index} className="break-words">
                            {name}
                        </li>
                    ))}
                </ul>
            </Ticket>
            <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/profile" className="max-sm:w-full">
                    See my bookings
                </Button>
                <Button variant="outline" onClick={onBookAnother} className="max-sm:w-full">
                    Make another booking
                </Button>
            </div>
        </motion.div>
    );
}
