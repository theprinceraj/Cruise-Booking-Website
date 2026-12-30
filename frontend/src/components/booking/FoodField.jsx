import { motion } from "motion/react";
import { cn } from "../../lib/cn.js";
import { MENU } from "../../lib/constants.js";
import Icon from "../ui/Icon.jsx";
import FieldError from "./FieldError.jsx";
import FoodMark from "./FoodMark.jsx";
import { SELECT_SPRING } from "./transitions.js";

const ERROR_ID = "dish-error";

function DishCard({ dish, menuId, menuLabel, isSelected, isInvalid, onSelect }) {
    return (
        <label
            className={cn(
                "relative flex min-h-[4.5rem] cursor-pointer items-center gap-3.5 rounded-2xl px-4 py-3 shadow-field ring-1 ring-inset transition duration-200 ease-spring active:scale-[0.98]",
                "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-maroon",
                isSelected ? "bg-maroon-wash shadow-lift ring-2 ring-maroon" : "bg-white ring-mist-line hover:bg-mist/50",
                isInvalid && "ring-alarm"
            )}>
            <input
                type="radio"
                name="dish"
                value={dish}
                checked={isSelected}
                onChange={() => onSelect(dish)}
                data-invalid={isInvalid || undefined}
                className="h-6 w-6 shrink-0 cursor-pointer appearance-none rounded-full bg-white outline-none ring-2 ring-inset ring-mist-strong checked:bg-maroon checked:ring-maroon"
            />
            {isSelected && (
                <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={SELECT_SPRING}
                    className="pointer-events-none absolute left-5 text-white">
                    <Icon name="check" className="h-4 w-4" />
                </motion.span>
            )}
            <span className="min-w-0 flex-1 font-semibold leading-tight first-letter:uppercase">{dish}</span>
            <span className="flex items-center gap-1.5 whitespace-nowrap text-base text-ink-soft">
                <FoodMark menuId={menuId} />
                {menuLabel}
            </span>
        </label>
    );
}

/** @param {{ value: string | null, onChange: (dish: string) => void, error?: string }} props */
export default function FoodField({ value, onChange, error }) {
    return (
        <fieldset aria-describedby={error ? ERROR_ID : undefined} className="min-w-0">
            <legend className="sr-only">Dish for this booking</legend>
            {error && <FieldError id={ERROR_ID}>{error}</FieldError>}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {MENU.map(({ id, label, dishes }) =>
                    dishes.map((dish) => (
                        <DishCard
                            key={dish}
                            dish={dish}
                            menuId={id}
                            menuLabel={label}
                            isSelected={dish === value}
                            isInvalid={Boolean(error)}
                            onSelect={onChange}
                        />
                    ))
                )}
            </div>
        </fieldset>
    );
}
