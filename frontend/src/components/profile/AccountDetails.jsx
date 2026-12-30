import LogOutButton from "./LogOutButton.jsx";

// The backend fills this in for everyone who has not given a name.
const PLACEHOLDER_NAME = "Your Full Name";

/** @param {{ profile: object | null }} props - null until the profile has loaded; logging out works regardless. */
export default function AccountDetails({ profile }) {
    const details = [
        { label: "Name", value: profile?.fullName === PLACEHOLDER_NAME ? null : profile?.fullName },
        { label: "Email", value: profile?.email },
        { label: "Phone", value: profile?.phone },
    ].filter(({ value }) => value);

    return (
        <section aria-labelledby="account-title" className="self-start rounded-3xl bg-white p-6 shadow-lift">
            <h2 id="account-title" className="text-2xl font-bold">
                Your account
            </h2>
            {details.length > 0 && (
                <dl className="mt-4 space-y-3">
                    {details.map(({ label, value }) => (
                        <div key={label}>
                            <dt className="text-base text-ink-soft">{label}</dt>
                            <dd className="break-words font-semibold">{value}</dd>
                        </div>
                    ))}
                </dl>
            )}
            <div className="mt-6">
                <LogOutButton />
            </div>
        </section>
    );
}
