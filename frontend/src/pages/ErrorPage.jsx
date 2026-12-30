import GravityLetters from "../components/rareui/gravity-letters.tsx";
import Button from "../components/ui/Button.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

const FALLING_DIGITS = ["4", "0", "4"];

export default function ErrorPage() {
    usePageTitle("Page not found");

    return (
        <section className="mx-auto grid max-w-page gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-20">
            <div className="self-center">
                <h1 className="signboard text-5xl sm:text-6xl">Page not found</h1>
                <p className="mt-4 max-w-[45ch] text-xl text-ink-soft">
                    Check the web address for typos. If you followed a link, the page may have moved.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <Button to="/">Go to the homepage</Button>
                    <Button to="/profile" variant="outline">
                        My bookings
                    </Button>
                </div>
            </div>
            {/* A small toy for the lost: purely decorative, so it is hidden from assistive tech. */}
            <GravityLetters
                aria-hidden="true"
                items={FALLING_DIGITS}
                size={64}
                color="#f7b93e"
                maxGlyphs={60}
                deviceTilt={false}
                className="grid h-72 cursor-pointer place-items-center rounded-3xl bg-night text-white shadow-lift lg:h-[26rem]">
                <p className="pointer-events-none text-mist-line">Tap to throw a 404 overboard</p>
            </GravityLetters>
        </section>
    );
}
