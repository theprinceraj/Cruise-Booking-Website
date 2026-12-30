import boatBlueHour from "../assets/photos/boat-blue-hour.avif";
import boatNight from "../assets/photos/boat-night.webp";
import boatOvercast from "../assets/photos/boat-overcast.avif";
import { GridReveal } from "../components/rareui/grid-reveal.tsx";
import Button from "../components/ui/Button.jsx";
import Icon from "../components/ui/Icon.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { FARE_PER_PASSENGER, INSTAGRAM_URL, MENU } from "../lib/constants.js";
import { formatRupees } from "../lib/format.js";

const BOOKING_STEPS = [
    { title: "Pick your date", detail: "Choose the day you want to sail." },
    { title: "Add your passengers", detail: "We need a name and age for everyone on board." },
    { title: "Confirm", detail: "Log in or sign up, and the booking is saved to your account." },
];

function Hero() {
    return (
        <section className="on-night overflow-hidden bg-night text-white">
            <div className="mx-auto grid max-w-page items-center lg:grid-cols-[5fr_7fr]">
                <div className="relative z-[1] px-4 pb-14 pt-2 max-lg:order-2 sm:px-6 lg:py-24">
                    <h1 className="signboard text-[clamp(3rem,10vw,5.25rem)]">Sail and dine on the river</h1>
                    <p className="mt-5 max-w-[34ch] text-xl">
                        Bring the family, pick a dish and step aboard Lenin Cruise.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                        <Button to="/booking" variant="lamp" className="px-8 text-xl">
                            Book your cruise
                        </Button>
                        <p className="text-xl">
                            <strong className="text-lamp">{formatRupees(FARE_PER_PASSENGER)}</strong> per passenger
                        </p>
                    </div>
                </div>
                {/* The photo's own sky and water are near black, so its edges fade into the section. */}
                <img
                    src={boatNight}
                    width="800"
                    height="560"
                    alt="The Lenin Cruise boat at night, its roof and curled prow outlined in gold lights that reflect on the river"
                    className="w-full [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,#000_18%,#000_88%,transparent),linear-gradient(to_bottom,transparent,#000_12%,#000_82%,transparent)] max-lg:order-1 lg:scale-110"
                />
            </div>
        </section>
    );
}

function TheBoat() {
    return (
        <section className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-5 lg:pt-6">
                    <h2 className="signboard text-4xl sm:text-5xl">This is the boat</h2>
                    <p className="mt-4 max-w-[42ch] text-xl text-ink-soft">
                        A long, low riverboat with a maroon roof and a prow that curls up at the end. When the light goes, it is
                        strung with gold from end to end.
                    </p>
                    <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex min-h-12 items-center gap-2 font-bold text-maroon underline underline-offset-4 hover:text-maroon-deep">
                        See more on Instagram
                        <Icon name="external" className="h-4 w-4" />
                    </a>
                </div>
                <div className="grid grid-cols-2 items-start gap-4 lg:col-span-7">
                    <GridReveal
                        src={boatOvercast}
                        aspect={600 / 443}
                        alt="The boat out on the river under a cloudy evening sky"
                        className="rounded-3xl shadow-lift max-sm:col-span-2"
                    />
                    <GridReveal
                        src={boatBlueHour}
                        aspect={600 / 452}
                        alt="The boat moored at the riverbank at dusk with every light on"
                        className="rounded-3xl shadow-lift max-sm:col-span-2 sm:mt-16"
                    />
                </div>
            </div>
        </section>
    );
}

function Menu() {
    return (
        <section className="mx-auto max-w-page px-4 sm:px-6">
            <div className="on-night grid gap-8 rounded-3xl bg-maroon p-6 text-white shadow-lift sm:p-10 lg:grid-cols-12 lg:p-14">
                <div className="lg:col-span-4">
                    <h2 className="signboard text-4xl sm:text-5xl">On the menu</h2>
                    <p className="mt-4 max-w-[30ch] text-xl">You pick your dish when you book.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                    {MENU.map(({ id, label, dishes }) => (
                        <div key={id} className="rounded-2xl bg-maroon-deep p-6">
                            <h3 className="font-semibold text-lamp">{label}</h3>
                            <ul className="mt-3 space-y-3 text-2xl font-semibold leading-tight">
                                {dishes.map((dish) => (
                                    <li key={dish} className="first-letter:uppercase">
                                        {dish}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function HowBookingWorks() {
    return (
        <section className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:py-24">
            <h2 className="signboard text-4xl sm:text-5xl">How booking works</h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
                {BOOKING_STEPS.map(({ title, detail }, index) => (
                    <li key={title} className="flex gap-4 rounded-3xl bg-white p-6 shadow-lift md:block md:p-8">
                        <span aria-hidden="true" className="signboard w-9 shrink-0 text-5xl text-maroon">
                            {index + 1}
                        </span>
                        <div className="md:mt-8">
                            <h3 className="text-2xl font-bold leading-tight">{title}</h3>
                            <p className="mt-1 max-w-[32ch] text-ink-soft">{detail}</p>
                        </div>
                    </li>
                ))}
            </ol>
            <Button to="/booking" className="mt-10 px-8 text-xl">
                Choose a date
            </Button>
        </section>
    );
}

export default function Home() {
    usePageTitle();

    return (
        <>
            <Hero />
            <TheBoat />
            <Menu />
            <HowBookingWorks />
        </>
    );
}
