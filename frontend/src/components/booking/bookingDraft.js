import { FARE_PER_PASSENGER, MENU } from "../../lib/constants.js";

const STORAGE_KEY = "bookingDraft";
const DATE_KEY = /^(\d{4})-(\d{2})-(\d{2})$/;
const MAX_AGE = 120;

let lastPassengerId = 0;

export const createPassenger = ({ name = "", age = "" } = {}) => ({ id: `passenger-${++lastPassengerId}`, name, age });

const createDraft = () => ({ cruiseDate: null, passengers: [createPassenger()], dish: null });

export const startOfToday = () => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

/** "2027-01-05" for a local calendar day, so a saved draft keeps its day in every timezone. */
export const toDateKey = (date) =>
    [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");

/** Local midnight of a date key, or null when it is missing or not a real day. */
export const fromDateKey = (key) => {
    const [, year, month, day] = DATE_KEY.exec(key ?? "") ?? [];
    if (!year) return null;
    const date = new Date(Number(year), Number(month) - 1, Number(day));
    return toDateKey(date) === key ? date : null;
};

const isUpcoming = (dateKey) => {
    const date = fromDateKey(dateKey);
    return date !== null && date >= startOfToday();
};

const findDishType = (dish) => MENU.find(({ dishes }) => dishes.includes(dish));

const asText = (value) => (typeof value === "string" ? value : "");

/** Rebuilds a draft from storage, keeping only the parts that are still valid. */
export const loadDraft = () => {
    try {
        const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
        if (!saved) return createDraft();

        const passengers = Array.isArray(saved.passengers)
            ? saved.passengers
                  .filter(Boolean)
                  .map(({ name, age }) => createPassenger({ name: asText(name), age: asText(age) }))
            : [];
        return {
            cruiseDate: isUpcoming(saved.cruiseDate) ? saved.cruiseDate : null,
            passengers: passengers.length > 0 ? passengers : [createPassenger()],
            dish: findDishType(saved.dish) ? saved.dish : null,
        };
    } catch {
        return createDraft();
    }
};

export const saveDraft = (draft) => {
    try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
        // Storage can be full or blocked. The form still works, it just won't survive a reload.
    }
};

export const clearDraft = () => {
    try {
        sessionStorage.removeItem(STORAGE_KEY);
    } catch {
        // Nothing was stored if storage is blocked.
    }
};

export const passengerField = (id, field) => `${id}.${field}`;

const isValidAge = (age) => /^\d{1,3}$/.test(age.trim()) && Number(age) <= MAX_AGE;

/** @returns {Record<string, string>} Messages by field. Empty when the draft can be booked. */
export const validateDraft = ({ cruiseDate, passengers, dish }) => {
    const errors = {};
    if (!isUpcoming(cruiseDate)) errors.cruiseDate = "Choose a date for your cruise.";
    for (const { id, name, age } of passengers) {
        if (!name.trim()) errors[passengerField(id, "name")] = "Enter this passenger's name.";
        if (!isValidAge(age)) errors[passengerField(id, "age")] = `Enter an age from 0 to ${MAX_AGE}.`;
    }
    if (!dish) errors.dish = "Choose a dish for your booking.";
    return errors;
};

export const getTotalCost = (passengerCount) => passengerCount * FARE_PER_PASSENGER;

/** The request body for a draft that has passed `validateDraft`. */
export const toBookingRequest = ({ cruiseDate, passengers, dish }) => ({
    cruiseDate: fromDateKey(cruiseDate).toISOString(),
    bookingDate: new Date().toISOString(),
    numberOfPassengers: passengers.length,
    passengerDetails: passengers.map(({ name, age }) => ({ name: name.trim(), age: Number(age) })),
    foodDetails: { foodType: findDishType(dish).id, selectedFood: dish },
    totalCost: getTotalCost(passengers.length),
    paymentStatus: "Pending",
});
