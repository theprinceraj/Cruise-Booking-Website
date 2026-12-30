import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import AuthForm from "../components/auth/AuthForm.jsx";
import AuthLayout from "../components/auth/AuthLayout.jsx";
import AuthLink from "../components/auth/AuthLink.jsx";
import CodeField from "../components/auth/CodeField.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useForm } from "../hooks/useForm.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { verifyEmail } from "../lib/api.js";

const EMPTY_FORM = { code: "" };
const CODE_LENGTH = 6;
// Long enough to see the slots turn green.
const SUCCESS_PAUSE_MS = 1000;
const ALREADY_VERIFIED = "User email already verified";

const SERVER_ERRORS = {
    "Invalid verification code": { code: "That code is incorrect. Check the email and enter it again." },
    "Verification code expired": {
        form: "That code has expired, and we can't send a new one. Sign up again with a different username, email and phone number.",
    },
    "User id is invalid": {
        form: "We couldn't find a signup waiting to be verified here. Check that the web address is complete.",
    },
};

const describeError = ({ message }) => SERVER_ERRORS[message] ?? { form: message };

const validate = ({ code }) => ({
    code: code.length !== CODE_LENGTH && "Enter all 6 digits of the code from the email.",
});

const submitCode = async (userId, code) => {
    try {
        await verifyEmail(userId, Number(code));
        return "Email verified. Log in to continue.";
    } catch (error) {
        if (error.message === ALREADY_VERIFIED) return "Your email is already verified. Log in to continue.";
        throw error;
    }
};

function VerifyForm({ from }) {
    const { userId } = useParams();
    const navigate = useNavigate();
    const { markLoggedOut } = useAuth();
    const [loginNotice, setLoginNotice] = useState(null);
    const hasAutoSubmitted = useRef(false);

    const { fieldProps, formError, isSubmitting, clearCount, handleSubmit, submitValues } = useForm({
        initialValues: EMPTY_FORM,
        validate,
        submit: ({ code }) => submitCode(userId.trim(), code),
        onSuccess: setLoginNotice,
        describeError,
        clearRejected: true,
    });

    useEffect(() => {
        if (!loginNotice) return undefined;
        const timer = setTimeout(() => {
            // After a refresh the partial signup session looks like a login, which would skip the login page.
            markLoggedOut();
            navigate("/login", { replace: true, state: { from, notice: loginNotice } });
        }, SUCCESS_PAUSE_MS);
        return () => clearTimeout(timer);
    }, [loginNotice, from, markLoggedOut, navigate]);

    // Only the first full code sends itself; after a mistake, people decide when to try again.
    const handleComplete = (code) => {
        if (hasAutoSubmitted.current) return;
        hasAutoSubmitted.current = true;
        submitValues({ code });
    };

    return (
        <AuthForm
            onSubmit={handleSubmit}
            error={formError}
            isBusy={isSubmitting || Boolean(loginNotice)}
            busyLabel="Verifying…"
            submitLabel="Verify email">
            <CodeField
                key={clearCount}
                label="6-digit code"
                isAccepted={Boolean(loginNotice)}
                onComplete={handleComplete}
                {...fieldProps("code")}
            />
        </AuthForm>
    );
}

export default function VerifyEmail() {
    usePageTitle("Verify your email");
    const { from, email } = useLocation().state ?? {};
    const { markLoggedOut } = useAuth();

    return (
        <AuthLayout title="Verify your email">
            <p className="mt-4 text-xl text-ink-soft">
                We sent a code to {email ? <strong className="break-words text-ink">{email}</strong> : "your email"}. Enter it
                here to finish signing up.
            </p>
            <VerifyForm from={from} />
            <h2 className="mt-8 font-bold">Can&apos;t find the email?</h2>
            <p className="mt-1 text-ink-soft">
                Look in your spam folder. If the address is wrong, you&apos;ll need to sign up with the correct one. You may also
                need a different username and phone number, as this signup is still holding yours.
            </p>
            {/* The partial signup session would otherwise bounce them off the signup page after a refresh. */}
            <AuthLink to="/signup" state={{ from }} onClick={markLoggedOut}>
                Sign up with a different email
            </AuthLink>
        </AuthLayout>
    );
}
