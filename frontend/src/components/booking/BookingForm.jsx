import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { useBookingDraft } from "../../hooks/useBookingDraft.js";
import { createBooking } from "../../lib/api.js";
import { toast } from "../rareui/toast.tsx";
import { clearDraft, toBookingRequest } from "./bookingDraft.js";
import BookingSummary from "./BookingSummary.jsx";
import ConfirmBar from "./ConfirmBar.jsx";
import DateField from "./DateField.jsx";
import FoodField from "./FoodField.jsx";
import FormSection from "./FormSection.jsx";
import PassengersField from "./PassengersField.jsx";

const LOGIN_STATE = {
    from: "/booking",
    notice: "Log in or sign up to confirm your booking. We've kept your details.",
};

const DUPLICATE_ERROR =
    "You already have a booking on this date with at least one of these passengers. Change the date or the passengers to book again.";

const describeError = ({ status, message }) =>
    status === 400 && message.startsWith("Duplicate booking") ? DUPLICATE_ERROR : message;

/** @param {{ onBooked: (booking: object) => void }} props - `onBooked` receives the booking that was sent. */
export default function BookingForm({ onBooked }) {
    const { isChecking, isLoggedIn, markLoggedOut } = useAuth();
    const navigate = useNavigate();
    const { draft, errors, setField, updatePassenger, addPassenger, removePassenger, validate } = useBookingDraft();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [serverError, setServerError] = useState(null);
    const formRef = useRef(null);
    const isMountedRef = useRef(false);
    // State only blocks a second submit after the next render. This blocks it at once.
    const isSendingRef = useRef(false);

    useEffect(() => {
        isMountedRef.current = true;
        return () => {
            isMountedRef.current = false;
        };
    }, []);

    // A server error describes the booking as it was sent, so it goes once the booking changes.
    useEffect(() => setServerError(null), [draft]);

    const goToLogin = () => navigate("/login", { state: LOGIN_STATE });

    const submitBooking = async () => {
        const booking = toBookingRequest(draft);
        isSendingRef.current = true;
        setIsSubmitting(true);
        setServerError(null);
        try {
            await createBooking(booking);
            clearDraft();
            toast.success("Booking saved");
            if (isMountedRef.current) onBooked(booking);
        } catch (error) {
            if (error.status === 401) {
                markLoggedOut();
                if (isMountedRef.current) goToLogin();
            } else {
                setServerError(describeError(error));
            }
        } finally {
            isSendingRef.current = false;
            setIsSubmitting(false);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (isSendingRef.current) return;

        // The errors have to be on the page before the first one can take focus.
        const isValid = flushSync(validate);
        if (!isValid) {
            formRef.current.querySelector('[aria-invalid="true"], [data-invalid]')?.focus();
        } else if (!isLoggedIn && !isChecking) {
            goToLogin();
        } else {
            submitBooking();
        }
    };

    return (
        <form
            ref={formRef}
            noValidate
            onSubmit={handleSubmit}
            className={`grid items-start lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-8 ${
                serverError ? "max-lg:[&_:is(input,button)]:scroll-mb-64" : "max-lg:[&_:is(input,button)]:scroll-mb-32"
            }`}>
            <div className="grid gap-3 sm:gap-5 sm:px-6 lg:px-0">
                <FormSection id="date" title="Choose your date">
                    <DateField
                        value={draft.cruiseDate}
                        onChange={(dateKey) => setField("cruiseDate", dateKey)}
                        error={errors.cruiseDate}
                        skipTo="passengers"
                    />
                </FormSection>
                <FormSection
                    id="passengers"
                    title="Who is coming?"
                    hint="Add everyone on board, including yourself. For a baby under one, enter 0 as the age.">
                    <PassengersField
                        passengers={draft.passengers}
                        errors={errors}
                        onUpdate={updatePassenger}
                        onAdd={addPassenger}
                        onRemove={removePassenger}
                    />
                </FormSection>
                <FormSection id="food" title="Pick your food" hint="Choose one dish for the whole booking.">
                    <FoodField value={draft.dish} onChange={(dish) => setField("dish", dish)} error={errors.dish} />
                </FormSection>
            </div>
            {/* No box of its own on phones, so the confirm bar sticks within the whole form. */}
            <div className="max-lg:contents lg:sticky lg:top-6">
                <div className="px-4 py-8 sm:px-6 lg:p-0">
                    <BookingSummary draft={draft} />
                    {!isLoggedIn && !isChecking && (
                        <p className="mt-4 text-ink-soft">
                            You will log in or sign up after you confirm. We&apos;ll keep what you&apos;ve filled in.
                        </p>
                    )}
                </div>
                <ConfirmBar passengerCount={draft.passengers.length} error={serverError} isBusy={isSubmitting} />
            </div>
        </form>
    );
}
