const PATHS = {
    check: "M5 12.5l4.5 4.5L19 7.5",
    clock: "M12 7v5l3 2M12 21a9 9 0 100-18 9 9 0 000 18z",
    cross: "M6 6l12 12M18 6L6 18",
    plus: "M12 5v14M5 12h14",
    arrowRight: "M5 12h14M13 6l6 6-6 6",
    external: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
    warning: "M12 8v5M12 16.5v.5M12 3L2.5 20h19L12 3z",
    info: "M12 11v6M12 7v.5M12 21a9 9 0 100-18 9 9 0 000 18z",
};

/** Decorative icon. Always pair it with visible text. */
export default function Icon({ name, className = "h-5 w-5" }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={`shrink-0 ${className}`}>
            <path d={PATHS[name]} />
        </svg>
    );
}
