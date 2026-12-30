import { motion } from "motion/react";
import Calendar from "react-calendar";
import "../../styles/calendar.css";
import { formatDate } from "../../lib/format.js";
import Icon from "../ui/Icon.jsx";
import { fromDateKey, startOfToday, toDateKey } from "./bookingDraft.js";
import FieldError from "./FieldError.jsx";
import { SELECT_SPRING } from "./transitions.js";

const ERROR_ID = "cruise-date-error";

/** @param {{ value: string | null, onChange: (dateKey: string) => void, error?: string, skipTo: string }} props */
export default function DateField({ value, onChange, error, skipTo }) {
    const today = startOfToday();

    // The library marks today and the chosen day with class names alone, so say it in text as well.
    const renderDayDetails = ({ date, view }) => {
        if (view !== "month") return null;
        const dateKey = toDateKey(date);
        return (
            <>
                {dateKey === toDateKey(today) && <span className="sr-only">, today</span>}
                {dateKey === value && (
                    <>
                        <span className="sr-only">, selected</span>
                        <motion.span
                            layoutId="chosen-day"
                            transition={SELECT_SPRING}
                            className="absolute inset-0.5 -z-10 rounded-2xl bg-maroon shadow-button"
                        />
                    </>
                )}
            </>
        );
    };

    return (
        <div
            role="group"
            aria-label="Cruise date"
            aria-describedby={error ? ERROR_ID : undefined}
            data-invalid={error ? true : undefined}
            tabIndex={-1}
            className="relative scroll-mt-24 rounded-2xl outline-offset-8">
            {error && <FieldError id={ERROR_ID}>{error}</FieldError>}
            <p role="status" className="text-xl">
                {value ? (
                    <>
                        Your date: <strong>{formatDate(fromDateKey(value))}</strong>
                    </>
                ) : (
                    <span className="text-ink-soft">No date chosen yet</span>
                )}
            </p>
            <a
                href={`#${skipTo}`}
                className="sr-only focus:not-sr-only focus:absolute focus:right-0 focus:top-0 focus:z-[1] focus:rounded-xl focus:bg-white focus:px-3 focus:py-2 focus:font-bold focus:shadow-lift">
                Skip the calendar
            </a>
            <Calendar
                className="mt-4 max-sm:-mx-3"
                value={fromDateKey(value)}
                onChange={(date) => onChange(toDateKey(date))}
                minDate={today}
                minDetail="year"
                locale="en-IN"
                calendarType="gregory"
                showNeighboringMonth={false}
                navigationAriaLive="polite"
                prev2Label={null}
                next2Label={null}
                prevAriaLabel="Previous"
                nextAriaLabel="Next"
                prevLabel={<Icon name="arrowRight" className="mx-auto h-5 w-5 rotate-180" />}
                nextLabel={<Icon name="arrowRight" className="mx-auto h-5 w-5" />}
                tileContent={renderDayDetails}
            />
        </div>
    );
}
