import { FARE_PER_PASSENGER } from "../../lib/constants.js";
import { formatDate, formatPassengerCount, formatRupees } from "../../lib/format.js";
import { AnimatedCounter } from "../rareui/animated-counter.tsx";
import { fromDateKey, getTotalCost } from "./bookingDraft.js";

function SummaryRow({ label, value }) {
    return (
        <div>
            <dt className="text-base text-ink-soft">{label}</dt>
            <dd className="text-xl font-bold leading-snug first-letter:uppercase">
                {value ?? <span className="font-normal text-ink-soft">Not chosen yet</span>}
            </dd>
        </div>
    );
}

/**
 * The booking so far, as a ticket. Stays stacked at every width, unlike `Ticket`, to fit the side column.
 * The punched corners are cut where the 8rem stub begins.
 */
export default function BookingSummary({ draft }) {
    const { cruiseDate, passengers, dish } = draft;
    const count = passengers.length;

    return (
        <section
            aria-labelledby="summary-title"
            className="[filter:drop-shadow(0_1px_1px_rgb(10_15_28/0.05))_drop-shadow(0_8px_16px_rgb(10_15_28/0.08))]">
            <div className="rounded-3xl bg-white [mask-image:radial-gradient(circle_0.75rem_at_0_calc(100%-8rem),transparent_97%,#000),radial-gradient(circle_0.75rem_at_100%_calc(100%-8rem),transparent_97%,#000)] [mask-position:left,right] [mask-repeat:no-repeat] [mask-size:51%_100%]">
                <div className="p-6">
                    <h2 id="summary-title" className="signboard text-2xl">
                        Your booking
                    </h2>
                    <dl className="mt-5 space-y-4">
                        <SummaryRow label="Date" value={cruiseDate && formatDate(fromDateKey(cruiseDate))} />
                        <SummaryRow label="Passengers" value={formatPassengerCount(count)} />
                        <SummaryRow label="Food" value={dish} />
                    </dl>
                </div>
                <div className="flex h-32 flex-col justify-center border-t-2 border-dashed border-mist-line px-6">
                    <p className="text-ink-soft">
                        {count} × {formatRupees(FARE_PER_PASSENGER)}
                    </p>
                    <p role="status" className="flex items-center justify-between gap-4">
                        <span className="text-xl font-bold">Total</span>
                        <AnimatedCounter
                            value={getTotalCost(count)}
                            prefix="₹"
                            grouping="indian"
                            className="signboard text-4xl"
                        />
                    </p>
                </div>
            </div>
        </section>
    );
}
