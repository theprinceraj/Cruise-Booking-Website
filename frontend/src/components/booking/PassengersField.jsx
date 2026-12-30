import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence } from "motion/react";
import { formatPassengerCount } from "../../lib/format.js";
import Button from "../ui/Button.jsx";
import Icon from "../ui/Icon.jsx";
import { passengerField } from "./bookingDraft.js";
import PassengerRow from "./PassengerRow.jsx";

export default function PassengersField({ passengers, errors, onUpdate, onAdd, onRemove }) {
    const rowsRef = useRef(new Map());
    const [announcement, setAnnouncement] = useState("");

    const registerRow = (id) => (element) => {
        if (element) rowsRef.current.set(id, element);
        else rowsRef.current.delete(id);
    };

    // The new row has to be on the page before it can take focus.
    const handleAdd = () => {
        const id = flushSync(onAdd);
        rowsRef.current.get(id).querySelector("input").focus();
    };

    /** Focus goes to the passenger who takes the removed one's place, or to the new last one. */
    const handleRemove = (index) => {
        const neighbour = passengers[index + 1] ?? passengers[index - 1];
        flushSync(() => {
            onRemove(passengers[index].id);
            setAnnouncement(`Passenger ${index + 1} removed. ${formatPassengerCount(passengers.length - 1)} left.`);
        });
        rowsRef.current.get(neighbour.id).focus();
    };

    return (
        <>
            <AnimatePresence initial={false}>
                {passengers.map((passenger, index) => (
                    <PassengerRow
                        key={passenger.id}
                        rowRef={registerRow(passenger.id)}
                        passenger={passenger}
                        number={index + 1}
                        nameError={errors[passengerField(passenger.id, "name")]}
                        ageError={errors[passengerField(passenger.id, "age")]}
                        onUpdate={(field, value) => onUpdate(passenger.id, field, value)}
                        onRemove={passengers.length > 1 ? () => handleRemove(index) : undefined}
                    />
                ))}
            </AnimatePresence>
            <Button variant="outline" onClick={handleAdd} className="max-sm:w-full">
                <Icon name="plus" />
                Add passenger
            </Button>
            <p role="status" className="sr-only">
                {announcement}
            </p>
        </>
    );
}
