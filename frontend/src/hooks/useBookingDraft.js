import { useEffect, useState } from "react";
import {
    createPassenger,
    loadDraft,
    passengerField,
    saveDraft,
    validateDraft,
} from "../components/booking/bookingDraft.js";

/** Booking form state, kept in sessionStorage so it survives a trip to the login page. */
export const useBookingDraft = () => {
    const [draft, setDraft] = useState(loadDraft);
    const [errors, setErrors] = useState({});

    useEffect(() => saveDraft(draft), [draft]);

    const clearError = (field) => setErrors((current) => ({ ...current, [field]: undefined }));

    const setField = (field, value) => {
        setDraft((current) => ({ ...current, [field]: value }));
        clearError(field);
    };

    const setPassengers = (update) =>
        setDraft((current) => ({ ...current, passengers: update(current.passengers) }));

    const updatePassenger = (id, field, value) => {
        setPassengers((passengers) =>
            passengers.map((passenger) => (passenger.id === id ? { ...passenger, [field]: value } : passenger))
        );
        clearError(passengerField(id, field));
    };

    /** Adds an empty row and returns its id. */
    const addPassenger = () => {
        const passenger = createPassenger();
        setPassengers((passengers) => [...passengers, passenger]);
        return passenger.id;
    };

    const removePassenger = (id) =>
        setPassengers((passengers) => passengers.filter((passenger) => passenger.id !== id));

    /** Shows any errors and returns whether the draft can be booked. */
    const validate = () => {
        const found = validateDraft(draft);
        setErrors(found);
        return Object.keys(found).length === 0;
    };

    return { draft, errors, setField, updatePassenger, addPassenger, removePassenger, validate };
};
