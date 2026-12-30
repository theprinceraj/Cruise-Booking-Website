import Icon from "../ui/Icon.jsx";

export default function FieldError({ id, children }) {
    return (
        <p id={id} className="mb-4 flex items-center gap-2 font-semibold text-alarm">
            <Icon name="warning" />
            {children}
        </p>
    );
}
