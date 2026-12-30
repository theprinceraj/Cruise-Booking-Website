/** The square veg / non-veg mark printed on food packets in India. Always shown next to the word. */
export default function FoodMark({ menuId }) {
    const isVeg = menuId === "veg";
    return (
        <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 ${isVeg ? "text-leaf" : "text-alarm"}`}>
            <rect x="1" y="1" width="14" height="14" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
            {isVeg ? <circle cx="8" cy="8" r="3.5" fill="currentColor" /> : <path d="M8 4l4 7.500H4z" fill="currentColor" />}
        </svg>
    );
}
