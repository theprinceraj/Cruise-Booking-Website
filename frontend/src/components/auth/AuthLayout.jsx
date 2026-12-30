import boatBlueHour from "../../assets/photos/boat-blue-hour.avif";

/** Form column in line with the page grid, with the boat on a night panel beside it on wide screens. */
export default function AuthLayout({ title, children }) {
    return (
        <div className="lg:grid lg:min-h-[46rem] lg:grid-cols-2">
            <section className="w-full px-4 py-10 sm:px-6 sm:py-14 lg:max-w-[36rem] lg:justify-self-end lg:py-16">
                <div className="max-w-md">
                    <h1 className="signboard text-5xl">{title}</h1>
                    {children}
                </div>
            </section>
            {/* Pinned to the top, so the photo stays put when messages make the form taller. */}
            <div className="hidden bg-night px-10 pb-16 pt-[8.5rem] lg:block">
                <img
                    src={boatBlueHour}
                    width="600"
                    height="452"
                    alt="The Lenin Cruise boat moored at the riverbank at dusk with every light on"
                    className="w-full max-w-[600px] rounded-3xl"
                />
            </div>
        </div>
    );
}
