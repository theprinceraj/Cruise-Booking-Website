import { useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { GooeyNav } from "../rareui/gooey-nav.tsx";
import Wordmark from "./Wordmark.jsx";

const BOOK = { label: "Book", href: "/booking" };
const MEMBER_LINKS = [{ label: "My bookings", href: "/profile" }, BOOK];
const GUEST_LINKS = [{ label: "Log in", href: "/login" }, { label: "Sign up", href: "/signup" }, BOOK];

export default function Header() {
    const { isChecking, isLoggedIn } = useAuth();
    const { pathname } = useLocation();

    let links = GUEST_LINKS;
    if (isChecking) links = [BOOK];
    else if (isLoggedIn) links = MEMBER_LINKS;

    // Booking is the main action, so it is lit unless the visitor is on another linked page.
    const current = links.findIndex(({ href }) => href === pathname);
    const lit = current === -1 ? links.indexOf(BOOK) : current;

    return (
        <header className="on-night dark bg-night">
            <div className="mx-auto flex max-w-page items-center justify-between gap-2 px-4 py-4 sm:px-6">
                <Wordmark />
                <GooeyNav
                    aria-label="Main"
                    items={links}
                    value={lit}
                    activeColor="#f7b93e"
                    activeLabelColor="#0a0f1c"
                    radius={16}
                    separation={10}
                    className="[&_a]:min-h-11 [&_a]:px-2 min-[360px]:[&_a]:px-2.5 [&_a]:text-sm [&_a]:font-semibold [&_a[data-active=false]]:text-mist sm:[&_a]:px-5 sm:[&_a]:text-base"
                />
            </div>
        </header>
    );
}
