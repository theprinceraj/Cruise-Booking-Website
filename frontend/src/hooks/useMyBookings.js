import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ApiError, getBookings, getProfile } from "../lib/api.js";
import { useAuth } from "./useAuth.js";

const LOAD_ERROR = "Something went wrong while loading your bookings. Please try again.";

/**
 * Loads the logged-in visitor's profile and then their bookings.
 * If the session has ended, sends them to log in and back.
 */
export const useMyBookings = () => {
    const [profile, setProfile] = useState(null);
    const [bookings, setBookings] = useState(null);
    const [error, setError] = useState(null);
    const [attempt, setAttempt] = useState(0);
    const { markLoggedOut } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const controller = new AbortController();

        const load = async () => {
            try {
                const loadedProfile = await getProfile(controller.signal);
                setProfile(loadedProfile);
                setBookings(await getBookings(loadedProfile.userId, controller.signal));
            } catch (failure) {
                if (controller.signal.aborted) return;
                if (failure.status === 401) {
                    markLoggedOut();
                    navigate("/login", {
                        replace: true,
                        state: { from: "/profile", notice: "Your login has expired. Log in again to see your bookings." },
                    });
                    return;
                }
                setError(failure instanceof ApiError ? failure.message : LOAD_ERROR);
            }
        };

        load();
        return () => controller.abort();
    }, [attempt, markLoggedOut, navigate]);

    const retry = () => {
        setError(null);
        setAttempt((current) => current + 1);
    };

    return { profile, bookings, error, retry };
};
