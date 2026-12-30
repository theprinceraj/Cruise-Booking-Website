import { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import PageLoader from "../ui/PageLoader.jsx";
import { Toaster } from "../rareui/toast.tsx";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";

export default function Layout() {
    return (
        <div className="flex min-h-screen flex-col">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:bg-lamp focus:px-4 focus:py-2 focus:font-bold">
                Skip to content
            </a>
            <Header />
            <main id="main" tabIndex={-1} className="flex-1 outline-none">
                <Suspense fallback={<PageLoader />}>
                    <Outlet />
                </Suspense>
            </main>
            <Footer />
            <ScrollRestoration />
            <Toaster position="top-center" />
        </div>
    );
}
