import { Link } from "react-router-dom";
import { cn } from "../../lib/cn.js";
import Spinner from "./Spinner.jsx";

const BASE =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-6 py-2.5 text-center font-semibold leading-tight transition duration-200 ease-spring active:scale-[0.97]";

const VARIANTS = {
    primary: "bg-maroon text-white shadow-button hover:bg-maroon-deep",
    lamp: "bg-lamp text-night shadow-button hover:bg-[#ffc95c]",
    outline: "bg-white text-ink shadow-field ring-1 ring-inset ring-mist-line hover:bg-mist",
};

/**
 * A button, or a router link that looks like one when `to` is given.
 *
 * @param {{ variant?: "primary" | "lamp" | "outline", to?: string, isBusy?: boolean, busyLabel?: string }} props
 */
export default function Button({
    variant = "primary",
    to,
    isBusy = false,
    busyLabel,
    type = "button",
    className = "",
    children,
    onClick,
    ...rest
}) {
    const classes = cn(BASE, VARIANTS[variant], className);

    if (to) {
        return (
            <Link to={to} className={classes} onClick={onClick} {...rest}>
                {children}
            </Link>
        );
    }

    // aria-disabled rather than disabled: the button keeps keyboard focus while it works.
    const handleClick = (event) => {
        if (isBusy) event.preventDefault();
        else onClick?.(event);
    };

    return (
        <button
            type={type}
            aria-disabled={isBusy || undefined}
            className={`${classes} ${isBusy ? "cursor-progress opacity-80" : ""}`}
            onClick={handleClick}
            {...rest}>
            {isBusy && <Spinner />}
            {isBusy && busyLabel ? busyLabel : children}
        </button>
    );
}
