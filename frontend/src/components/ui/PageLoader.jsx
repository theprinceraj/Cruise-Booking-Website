import Spinner from "./Spinner.jsx";

export default function PageLoader({ label = "Loading" }) {
    return (
        <div role="status" className="flex min-h-[50vh] items-center justify-center gap-3 text-ink-soft">
            <Spinner className="h-6 w-6" />
            {label}…
        </div>
    );
}
