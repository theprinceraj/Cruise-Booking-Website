import { usePageTitle } from "../../hooks/usePageTitle.js";
import Button from "../ui/Button.jsx";

/** Shown inside the layout when a page crashes, or when its code was replaced by a newer release. */
export default function PageError() {
    usePageTitle("Something went wrong");

    return (
        <section role="alert" className="mx-auto max-w-page px-4 py-12 sm:px-6 lg:py-20">
            <h1 className="signboard text-5xl sm:text-6xl">This page didn&apos;t load</h1>
            <p className="mt-4 max-w-[45ch] text-xl text-ink-soft">
                The site may have just been updated, or your connection dropped. Reloading usually fixes it.
            </p>
            <Button className="mt-8" onClick={() => window.location.reload()}>
                Reload the page
            </Button>
        </section>
    );
}
