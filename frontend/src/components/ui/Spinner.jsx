export default function Spinner({ className = "h-5 w-5" }) {
    return (
        <span
            aria-hidden="true"
            className={`inline-block shrink-0 animate-spin rounded-full border-[3px] border-current border-r-transparent ${className}`}
        />
    );
}
