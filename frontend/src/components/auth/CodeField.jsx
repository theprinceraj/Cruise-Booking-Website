import { forwardRef, useId, useImperativeHandle, useRef } from "react";
import { cn } from "../../lib/cn.js";
import { OtpInput } from "../rareui/otp-input.tsx";

// Slots spread to the width of the form, so six 44px targets still fit on a 320px screen.
const ROW =
    "w-full max-w-xs sm:max-w-none [&_[data-slot=otp-input-row]]:w-full [&_[data-slot=otp-input-row]]:justify-between [&_[data-slot=otp-input-row]]:gap-0";
const SLOT = "bg-white shadow-field size-11 sm:size-14 sm:rounded-[14px] sm:text-xl";
const SLOT_STATUS = {
    idle: "ring-1 ring-inset ring-mist-strong focus-visible:ring-2 focus-visible:ring-maroon",
    error: "ring-inset focus-visible:ring-[3px] focus-visible:ring-alarm",
    success: "",
};

/**
 * Six-slot code entry. OtpInput keeps its own digits, because controlling it closes the gap left by deleting a digit
 * in the middle. Change `key` to reset it.
 */
const CodeField = forwardRef(function CodeField({ label, value, error, isAccepted, onChange, onComplete }, ref) {
    const id = useId();
    const labelId = `${id}-label`;
    const errorId = `${id}-error`;
    const wrapper = useRef(null);

    let status = "idle";
    if (isAccepted) status = "success";
    else if (error) status = "error";

    useImperativeHandle(
        ref,
        () => ({
            focus: () => {
                const slots = [...wrapper.current.querySelectorAll("input")];
                (slots.find((slot) => !slot.value) ?? slots[0]).focus();
            },
        }),
        []
    );

    return (
        <div ref={wrapper}>
            <p id={labelId} className="mb-2 font-semibold">
                {label}
            </p>
            <OtpInput
                role="group"
                aria-labelledby={labelId}
                aria-describedby={error ? errorId : undefined}
                defaultValue={value}
                status={status}
                onChange={onChange}
                onComplete={onComplete}
                className={ROW}
                slotClassName={cn(SLOT, SLOT_STATUS[status])}
            />
            {error && (
                <p id={errorId} role="alert" className="mt-2 text-base font-semibold text-alarm">
                    {error}
                </p>
            )}
        </div>
    );
});

export default CodeField;
