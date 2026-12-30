import Icon from "../ui/Icon.jsx";
import { INSTAGRAM_URL } from "../../lib/constants.js";

export default function Footer() {
    return (
        <footer className="on-night bg-night text-white">
            <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-8 sm:px-6">
                <p>
                    Lenin Cruise
                    <span className="block text-base text-mist-line">
                        Interface components by{" "}
                        <a href="https://rareui.com" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-lamp">
                            Rare UI
                        </a>
                    </span>
                </p>
                <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 font-semibold underline underline-offset-4 hover:text-lamp">
                    @lenincruises on Instagram
                    <Icon name="external" className="h-4 w-4" />
                </a>
            </div>
        </footer>
    );
}
