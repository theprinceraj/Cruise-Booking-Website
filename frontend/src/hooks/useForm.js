import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const describeByMessage = (error) => ({ form: error.message });

/**
 * State and submit flow for a small form of text fields.
 *
 * Errors are keyed by field name, plus `form` for anything that belongs to no single field.
 *
 * @param {object} options
 * @param {Record<string, string>} options.initialValues - Field order here decides which invalid field gets focus.
 * @param {(values: object) => Record<string, string | false>} options.validate
 * @param {(values: object) => Promise<unknown>} options.submit
 * @param {(result: unknown, values: object) => void} [options.onSuccess] - Skipped if the form has left the page.
 * @param {(error: Error) => Record<string, string>} [options.describeError] - Turns a failed submit into errors.
 * @param {boolean} [options.clearRejected] - Empty the fields a failed submit blames, ready to retype.
 */
export function useForm({
    initialValues,
    validate,
    submit,
    onSuccess,
    describeError = describeByMessage,
    clearRejected = false,
}) {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    // A key for inputs that hold their own value, so that clearing them here clears them there too.
    const [clearCount, setClearCount] = useState(0);
    const inputs = useRef({});
    const isMounted = useRef(false);

    useEffect(() => {
        isMounted.current = true;
        return () => {
            isMounted.current = false;
        };
    }, []);

    const showErrors = (nextErrors, { clear = false } = {}) => {
        const invalidNames = Object.keys(initialValues).filter((name) => nextErrors[name]);
        // Render the messages first, so a screen reader reads them out with the field that takes focus.
        flushSync(() => {
            setErrors(nextErrors);
            if (clear && invalidNames.length > 0) {
                setValues((current) => ({ ...current, ...Object.fromEntries(invalidNames.map((name) => [name, ""])) }));
                setClearCount((count) => count + 1);
            }
        });
        inputs.current[invalidNames[0]]?.focus();
    };

    const submitValues = async (submitted) => {
        if (isSubmitting) return;

        const invalid = validate(submitted);
        if (Object.values(invalid).some(Boolean)) {
            showErrors(invalid);
            return;
        }

        setErrors({});
        setIsSubmitting(true);
        try {
            const result = await submit(submitted);
            if (isMounted.current) onSuccess?.(result, submitted);
        } catch (error) {
            if (isMounted.current) showErrors(describeError(error), { clear: clearRejected });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        submitValues(values);
    };

    const fieldProps = (name) => ({
        name,
        value: values[name],
        error: errors[name],
        ref: (input) => {
            inputs.current[name] = input;
        },
        // Native inputs pass an event, Rare UI inputs pass the value itself.
        onChange: (eventOrValue) => {
            const value = eventOrValue.target ? eventOrValue.target.value : eventOrValue;
            setValues((current) => ({ ...current, [name]: value }));
            setErrors((current) => ({ ...current, [name]: undefined }));
        },
    });

    return { fieldProps, formError: errors.form, isSubmitting, clearCount, handleSubmit, submitValues };
}
