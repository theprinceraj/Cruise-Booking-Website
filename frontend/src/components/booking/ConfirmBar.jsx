import { formatPassengerCount } from "../../lib/format.js";
import { AnimatedCounter } from "../rareui/animated-counter.tsx";
import Alert from "../ui/Alert.jsx";
import Button from "../ui/Button.jsx";
import { getTotalCost } from "./bookingDraft.js";

/**
 * The confirm button. On phones it sits in a bar with the total, stuck to the bottom of the screen until the
 * form ends. It lets go on very short screens, where it would hide too much of the form.
 */
export default function ConfirmBar({ passengerCount, error, isBusy }) {
    return (
        <div className="z-[2] max-lg:rounded-t-3xl max-lg:bg-white max-lg:px-4 max-lg:py-3 max-lg:shadow-[0_-1px_2px_rgb(10_15_28/0.05),0_-12px_32px_-8px_rgb(10_15_28/0.18)] max-lg:[@media(min-height:30rem)]:sticky max-lg:[@media(min-height:30rem)]:bottom-0 sm:max-lg:px-6 lg:mt-5">
            {error && (
                <Alert tone="error" className="mb-3 text-base">
                    {error}
                </Alert>
            )}
            <div className="flex items-center justify-between gap-4">
                {/* The summary already says this to screen readers. */}
                <div aria-hidden="true" className="lg:hidden">
                    <AnimatedCounter
                        value={getTotalCost(passengerCount)}
                        prefix="₹"
                        grouping="indian"
                        className="-my-1.5 text-2xl font-bold"
                    />
                    <p className="text-base leading-tight text-ink-soft">{formatPassengerCount(passengerCount)}</p>
                </div>
                <Button type="submit" isBusy={isBusy} busyLabel="Confirming…" className="lg:w-full lg:text-xl">
                    Confirm booking
                </Button>
            </div>
        </div>
    );
}
