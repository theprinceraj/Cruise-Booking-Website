const rupees = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
});

const longDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
});

export const formatRupees = (amount) => rupees.format(amount);

/** @param {Date | string} value - A Date or an ISO date string. */
export const formatDate = (value) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "Date unavailable" : longDate.format(date);
};

export const formatPassengerCount = (count) => `${count} ${count === 1 ? "passenger" : "passengers"}`;
