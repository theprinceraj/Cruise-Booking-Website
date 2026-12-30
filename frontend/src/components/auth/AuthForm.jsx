import Alert from "../ui/Alert.jsx";
import Button from "../ui/Button.jsx";

/** The raised surface shared by the auth forms: fields, then any form-wide error, then the submit button. */
export default function AuthForm({ onSubmit, error, isBusy, busyLabel, submitLabel, children }) {
    return (
        <form
            noValidate
            onSubmit={onSubmit}
            className="mt-6 space-y-5 rounded-3xl bg-white p-5 shadow-lift max-[359px]:-mx-2 max-[359px]:px-3 sm:p-8">
            {children}
            {error && <Alert tone="error">{error}</Alert>}
            <Button type="submit" isBusy={isBusy} busyLabel={busyLabel} className="w-full text-xl">
                {submitLabel}
            </Button>
        </form>
    );
}
