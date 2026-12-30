const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIAN_PREFIX = /^(?:0091|91|0)(?=[6-9]\d{9}$)/;

/** Digits only. Drops the Indian prefix, so one number is always stored the same way however it was typed. */
export const normalizePhone = (phone) => phone.replace(/\D/g, "").replace(INDIAN_PREFIX, "");

export const checkEmail = (email) => {
    if (!email.trim()) return "Enter your email address.";
    return !EMAIL_SHAPE.test(email.trim()) && "Enter a full email address, like name@example.com.";
};

export const checkPhone = (phone) => {
    if (!phone.trim()) return "Enter your phone number.";
    const { length } = normalizePhone(phone);
    const hasOnlyPhoneCharacters = /^[\d\s()+.-]+$/.test(phone);
    return (!hasOnlyPhoneCharacters || length < 8 || length > 15) && "Enter a full phone number, like 98300 12345.";
};
