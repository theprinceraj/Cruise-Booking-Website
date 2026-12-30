import { motion, useIsPresent } from "motion/react";
import { DeleteButton } from "../rareui/delete-button.tsx";
import TextField from "../ui/TextField.jsx";
import { ENTER_SPRING } from "./transitions.js";

const LEAVE = { opacity: 0, height: 0, overflow: "hidden", transition: { duration: 0.25, ease: [0.32, 0.72, 0, 1] } };

/** Without `onRemove` the passenger cannot be removed. */
export default function PassengerRow({ rowRef, passenger, number, nameError, ageError, onUpdate, onRemove }) {
    const { name, age } = passenger;
    const isPresent = useIsPresent();

    return (
        // A new row takes its full height at once, so the field that gets focus is already where it will stay.
        <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={LEAVE}
            transition={ENTER_SPRING}
            inert={isPresent ? undefined : ""}>
            <div
                ref={rowRef}
                role="group"
                aria-label={`Passenger ${number}`}
                tabIndex={-1}
                className="scroll-mt-4 rounded-2xl outline-offset-4">
                <div className="flex min-h-12 items-center justify-between gap-4">
                    <h3 className="text-xl font-bold">Passenger {number}</h3>
                    {onRemove && <DeleteButton label={`Remove passenger ${number}`} onConfirm={onRemove} />}
                </div>
                <div className="mt-1 grid gap-4 sm:grid-cols-[1fr_11rem]">
                    <TextField
                        label="Full name"
                        value={name}
                        onChange={(event) => onUpdate("name", event.target.value)}
                        error={nameError}
                        autoComplete="off"
                        autoCapitalize="words"
                        spellCheck={false}
                        maxLength={100}
                    />
                    <TextField
                        label="Age"
                        value={age}
                        onChange={(event) => onUpdate("age", event.target.value)}
                        error={ageError}
                        inputMode="numeric"
                        autoComplete="off"
                        maxLength={3}
                        inputClassName="max-sm:max-w-28"
                    />
                </div>
            </div>
            <hr className="my-6 border-mist-deep" />
        </motion.div>
    );
}
