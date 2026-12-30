import { Link } from "react-router-dom";

/** Site name with the curled prow of the boat, drawn as its string of lights. */
export default function Wordmark() {
    return (
        <Link to="/" className="flex items-center gap-2 text-white sm:gap-2.5">
            <svg viewBox="0 0 44 32" fill="none" aria-hidden="true" className="hidden h-6 w-auto text-lamp min-[360px]:block sm:h-8">
                <path
                    d="M2 22c9 5 22 5 29 0 6-4 11-9 10-14-1-4-6-5-8-1-1.500 3 1 5.500 3.500 4"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <span className="signboard whitespace-nowrap text-base min-[360px]:text-lg sm:text-2xl">Lenin Cruise</span>
        </Link>
    );
}
