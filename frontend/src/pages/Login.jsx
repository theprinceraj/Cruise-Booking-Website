import { useLocation } from "react-router-dom";
import AuthForm from "../components/auth/AuthForm.jsx";
import AuthLayout from "../components/auth/AuthLayout.jsx";
import AuthLink from "../components/auth/AuthLink.jsx";
import GuestOnly from "../components/auth/GuestOnly.jsx";
import PasswordField from "../components/auth/PasswordField.jsx";
import { checkEmail } from "../components/auth/validation.js";
import { toast } from "../components/rareui/toast.tsx";
import Alert from "../components/ui/Alert.jsx";
import TextField from "../components/ui/TextField.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useForm } from "../hooks/useForm.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { logIn } from "../lib/api.js";

const EMPTY_FORM = { email: "", password: "" };

const validate = ({ email, password }) => ({
    email: checkEmail(email),
    password: !password && "Enter your password.",
});

function LoginForm() {
    const { markLoggedIn } = useAuth();
    const { fieldProps, formError, isSubmitting, handleSubmit } = useForm({
        initialValues: EMPTY_FORM,
        validate,
        submit: async ({ email, password }) => {
            await logIn({ email: email.trim(), password });
            // GuestOnly takes it from here and sends them back to the page they came from.
            markLoggedIn();
            toast.success("You're logged in");
        },
    });

    return (
        <AuthForm
            onSubmit={handleSubmit}
            error={formError}
            isBusy={isSubmitting}
            busyLabel="Logging in…"
            submitLabel="Log in">
            <TextField label="Email" type="email" autoComplete="username" aria-required {...fieldProps("email")} />
            <PasswordField autoComplete="current-password" {...fieldProps("password")} />
        </AuthForm>
    );
}

export default function Login() {
    usePageTitle("Log in");
    const { state } = useLocation();

    return (
        <GuestOnly>
            <AuthLayout title="Log in">
                {state?.notice && <Alert className="mt-6">{state.notice}</Alert>}
                <LoginForm />
                <p className="mt-6">
                    New here?{" "}
                    <AuthLink to="/signup" state={{ from: state?.from }}>
                        Sign up
                    </AuthLink>
                </p>
            </AuthLayout>
        </GuestOnly>
    );
}
