import { useLocation, useNavigate } from "react-router-dom";
import AuthForm from "../components/auth/AuthForm.jsx";
import AuthLayout from "../components/auth/AuthLayout.jsx";
import AuthLink from "../components/auth/AuthLink.jsx";
import GuestOnly from "../components/auth/GuestOnly.jsx";
import PasswordField from "../components/auth/PasswordField.jsx";
import { checkEmail, checkPhone, normalizePhone } from "../components/auth/validation.js";
import TextField from "../components/ui/TextField.jsx";
import { useForm } from "../hooks/useForm.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { signUp } from "../lib/api.js";

const EMPTY_FORM = { username: "", email: "", phone: "", password: "" };

const SERVER_ERRORS = {
    "Username already in use": { username: "Username already in use. Try a different one." },
    "Email already in use": { email: "Email already in use. Log in instead, or use a different email." },
    "Phone number already in use": { phone: "Phone number already in use. Log in instead, or use a different number." },
    "Invalid email format": { email: "This email address isn't valid. Check it for typos." },
    "Invalid phone number": { phone: "This phone number isn't valid. Check it for missing or extra digits." },
    // What the server sends when signup itself breaks, with a 404 status.
    "Internal Error": { form: "Something went wrong and we couldn't finish signing you up. Please try again in a few minutes." },
};

const describeError = ({ message }) => SERVER_ERRORS[message] ?? { form: message };

const validate = ({ username, email, phone, password }) => ({
    username: !username.trim() && "Choose a username.",
    email: checkEmail(email),
    phone: checkPhone(phone),
    password: !password && "Choose a password.",
});

const submit = ({ username, email, phone, password }) =>
    signUp({ username: username.trim(), email: email.trim(), phone: normalizePhone(phone), password });

function SignupForm({ from }) {
    const navigate = useNavigate();
    const { fieldProps, formError, isSubmitting, handleSubmit } = useForm({
        initialValues: EMPTY_FORM,
        validate,
        submit,
        describeError,
        // Not logged in yet: signing up only opens a partial session, so they still log in after verifying.
        onSuccess: ({ userId }, { email }) =>
            navigate(`/verify-email/${userId}`, { state: { from, email: email.trim() } }),
    });

    return (
        <AuthForm
            onSubmit={handleSubmit}
            error={formError}
            isBusy={isSubmitting}
            busyLabel="Signing up…"
            submitLabel="Sign up">
            <TextField
                label="Username"
                autoComplete="nickname"
                autoCapitalize="none"
                spellCheck={false}
                aria-required
                {...fieldProps("username")}
            />
            <TextField
                label="Email"
                hint="We'll send a code here to verify it."
                type="email"
                autoComplete="email"
                aria-required
                {...fieldProps("email")}
            />
            <TextField
                label="Phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                aria-required
                {...fieldProps("phone")}
            />
            <PasswordField strength autoComplete="new-password" {...fieldProps("password")} />
        </AuthForm>
    );
}

export default function Signup() {
    usePageTitle("Sign up");
    const from = useLocation().state?.from;

    return (
        <GuestOnly>
            <AuthLayout title="Sign up">
                <SignupForm from={from} />
                <p className="mt-6">
                    Already have an account?{" "}
                    <AuthLink to="/login" state={{ from }}>
                        Log in
                    </AuthLink>
                </p>
            </AuthLayout>
        </GuestOnly>
    );
}
