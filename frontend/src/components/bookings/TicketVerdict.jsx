import { motion, useReducedMotion } from "motion/react";
import { forwardRef } from "react";
import Icon from "../ui/Icon.jsx";
import Spinner from "../ui/Spinner.jsx";

// Each verdict has its own words, icon and colour, so none depends on colour alone.
const VERDICTS = {
    checking: { title: "Checking ticket", classes: "bg-mist-deep text-ink" },
    valid: {
        title: "Valid ticket",
        detail: "Paid, and for today.",
        icon: "check",
        classes: "bg-leaf text-white",
    },
    otherDay: {
        title: "Not for today",
        detail: "This ticket is paid, but for a different date.",
        icon: "clock",
        classes: "bg-lamp text-night",
    },
    unpaid: {
        title: "Not paid",
        detail: "We found the booking, but its payment is not confirmed.",
        icon: "cross",
        classes: "bg-alarm text-white",
    },
    invalid: {
        title: "Not a valid ticket",
        detail: "This code does not match any booking.",
        icon: "cross",
        classes: "bg-alarm text-white",
    },
    unverified: {
        title: "We couldn't verify this ticket",
        detail: "The code may be wrong or damaged, or something went wrong on our side.",
        icon: "warning",
        classes: "bg-ink-soft text-white",
    },
    offline: {
        title: "No connection",
        detail: "We couldn't reach the server, so this ticket has not been checked yet.",
        icon: "info",
        classes: "bg-white text-ink",
    },
};

// Only the icon moves. The words and colour are there from the first frame.
const ARRIVE = { type: "spring", duration: 0.22, bounce: 0.35 };

/** The answer boarding staff read at arm's length. The ref goes to the heading. */
const TicketVerdict = forwardRef(function TicketVerdict({ status }, headingRef) {
    const prefersReducedMotion = useReducedMotion();
    const { title, detail, icon, classes } = VERDICTS[status];
    return (
        <div role="status" className={classes}>
            <div className="mx-auto flex max-w-page flex-col gap-4 px-4 pb-12 pt-6 sm:flex-row sm:items-center sm:gap-8 sm:px-6 sm:pb-20 sm:pt-12">
                {icon ? (
                    <motion.span
                        key={status}
                        initial={prefersReducedMotion ? false : { scale: 0.6 }}
                        animate={{ scale: 1 }}
                        transition={ARRIVE}
                        className="-ml-2 block w-24 shrink-0 sm:w-36">
                        <Icon name={icon} className="h-auto w-full" />
                    </motion.span>
                ) : (
                    <Spinner className="h-24 w-24 sm:h-36 sm:w-36" />
                )}
                <div className="min-w-0">
                    <h1
                        ref={headingRef}
                        tabIndex={-1}
                        className="signboard text-[clamp(2.75rem,14vw,6rem)] outline-none">
                        {title}
                    </h1>
                    {detail && <p className="mt-2 max-w-[40ch] text-xl font-semibold">{detail}</p>}
                </div>
            </div>
        </div>
    );
});

export default TicketVerdict;
