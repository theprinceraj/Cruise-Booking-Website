import { forwardRef, useId, useImperativeHandle, useRef } from "react";
import { cn } from "../../lib/cn.js";
import { PasswordInput } from "../rareui/password-input.tsx";

// Matches TextField. The monospaced face keeps the drawn characters and caret in step with the real input.
const FIELD =
    "max-w-none [&_[data-slot=password-input-field]]:bg-white [&_[data-slot=password-input-field]]:shadow-field [&_[data-slot=password-input-field]]:ring-1 [&_[data-slot=password-input-field]]:ring-inset [&_[data-slot=password-input-field]]:transition-shadow";
const FIELD_IDLE =
    "[&_[data-slot=password-input-field]]:ring-mist-strong [&:has(input:focus)_[data-slot=password-input-field]]:ring-2 [&:has(input:focus)_[data-slot=password-input-field]]:ring-maroon";
const FIELD_INVALID =
    "[&_[data-slot=password-input-field]]:ring-alarm [&:has(input:focus)_[data-slot=password-input-field]]:ring-2";
const TOGGLE =
    "[&_[data-slot=password-input-toggle]]:mr-0.5 [&_[data-slot=password-input-toggle]]:size-11 [&_[data-slot=password-input-toggle]]:text-ink-soft [&_[data-slot=password-input-toggle]:focus-visible]:ring-maroon";
const METER =
    "[&_[data-slot=password-input-strength]_.text-xs]:text-base [&_[data-slot=password-input-strength]_.text-xs]:leading-6 [&_[data-slot=password-input-strength]_.text-xs_span]:text-ink-soft [&_[data-slot=password-input-strength]_.h-4]:h-6";
// Inset, so the browser's autofill colour does not paint over the ring.
const INPUT = "m-0.5 h-11 w-[calc(100%-4px)] rounded-[10px] pl-3.5 pr-1.5 autofill:shadow-[inset_0_0_0_100px_#ffffff]";

/** @param {{ error?: string, strength?: boolean }} props - `strength` shows an advisory meter; it never blocks. */
const PasswordField = forwardRef(function PasswordField({ error, strength = false, ...inputProps }, ref) {
    const id = useId();
    const errorId = `${id}-error`;
    const wrapper = useRef(null);

    // PasswordInput takes no ref, so reach its input through the wrapper.
    useImperativeHandle(ref, () => ({ focus: () => wrapper.current.querySelector("input").focus() }), []);

    return (
        <div ref={wrapper}>
            <label htmlFor={id} className="mb-1.5 block font-semibold">
                Password
            </label>
            <PasswordInput
                id={id}
                strength={strength}
                aria-required
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={cn(FIELD, error ? FIELD_INVALID : FIELD_IDLE, TOGGLE, METER)}
                inputClassName={INPUT}
                {...inputProps}
            />
            {/* The meter floats over this space. It needs a value and the error means there is none, so they never meet. */}
            <div className={strength ? "min-h-12" : undefined}>
                {error && (
                    <p id={errorId} className="pt-1.5 text-base font-semibold text-alarm">
                        {error}
                    </p>
                )}
            </div>
        </div>
    );
});

export default PasswordField;
