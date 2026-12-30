import { forwardRef, useId } from "react";

/**
 * Labelled input with an optional hint and an inline error, wired up for screen readers.
 * Remaining props go to the <input>.
 */
const TextField = forwardRef(function TextField(
    { label, hint, error, trailing, className = "", inputClassName = "", ...inputProps },
    ref
) {
    const id = useId();
    const hintId = `${id}-hint`;
    const errorId = `${id}-error`;
    const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;

    return (
        <div className={className}>
            <label htmlFor={id} className="block font-semibold">
                {label}
            </label>
            {hint && (
                <p id={hintId} className="text-base text-ink-soft">
                    {hint}
                </p>
            )}
            <div className="relative mt-1.5">
                <input
                    ref={ref}
                    id={id}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={describedBy}
                    className={`h-12 w-full rounded-xl bg-white px-4 text-ink shadow-field outline-none ring-1 ring-inset transition-shadow placeholder:text-ink-soft focus:ring-2 ${
                        error ? "ring-alarm" : "ring-mist-strong focus:ring-maroon"
                    } ${inputClassName}`}
                    {...inputProps}
                />
                {trailing}
            </div>
            {error && (
                <p id={errorId} className="mt-1.5 text-base font-semibold text-alarm">
                    {error}
                </p>
            )}
        </div>
    );
});

export default TextField;
