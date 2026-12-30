const NETWORK_ERROR = "We couldn't reach the server. Check your connection and try again.";
const SERVER_ERROR = "Something went wrong on our side. Please try again in a few minutes.";

/** A failed API call. `message` is always safe to show; `status` is 0 when the server was unreachable. */
export class ApiError extends Error {
    constructor(message, { status = 0, data = null } = {}) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.data = data;
    }
}

/**
 * Calls the backend and returns the parsed JSON body.
 *
 * @param {string} path
 * @param {{ method?: string, body?: object, signal?: AbortSignal }} [options]
 * @throws {ApiError} on a network failure, a non-2xx status or an unreadable response.
 */
async function request(path, { method = "GET", body, signal } = {}) {
    let response;
    try {
        response = await fetch(path, {
            method,
            signal,
            credentials: "include",
            headers: { Accept: "application/json", ...(body && { "Content-Type": "application/json" }) },
            body: body && JSON.stringify(body),
        });
    } catch (error) {
        if (error.name === "AbortError") throw error;
        throw new ApiError(NETWORK_ERROR);
    }

    const { status } = response;
    const data = await response.json().catch(() => null);
    signal?.throwIfAborted();

    if (!response.ok) {
        // Server faults carry internal details that mean nothing to a passenger.
        const message = status < 500 && data?.message ? data.message : SERVER_ERROR;
        throw new ApiError(message, { status, data });
    }
    if (data === null) throw new ApiError(SERVER_ERROR, { status });
    return data;
}

export const getSessionStatus = (signal) => request("/api/user/session-status", { signal });

export const signUp = ({ username, email, phone, password }) =>
    request("/api/user/signup", { method: "PUT", body: { username, email, phone, password } });

export const logIn = ({ email, password }) => request("/api/user/login", { method: "POST", body: { email, password } });

export const logOut = () => request("/api/user/logout", { method: "POST" });

export const verifyEmail = (userId, code) =>
    request(`/api/user/verify/${encodeURIComponent(userId)}`, {
        method: "POST",
        body: { oneTimeVerificationCode: code },
    });

export const getProfile = (signal) =>
    request("/api/profile/", { method: "POST", signal }).then(({ profile }) => profile);

export const getBookings = (userId, signal) =>
    request(`/api/bookings/${encodeURIComponent(userId)}`, { signal }).then(({ bookings }) => bookings);

export const createBooking = (booking) => request("/api/bookings", { method: "POST", body: booking });

/** Returns the ticket's QR code as a data URL. Only paid bookings have one. */
export const getTicketQr = (bookingId, signal) =>
    request(`/api/qr/${encodeURIComponent(bookingId)}`, { signal }).then(({ qrData }) => qrData);

export const verifyTicket = (token, signal) => request("/api/qr/verify", { method: "POST", body: { token }, signal });
