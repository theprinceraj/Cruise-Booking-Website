import Icon from "./Icon.jsx";

const STATUSES = {
    Paid: { label: "Paid", icon: "check", classes: "bg-leaf-wash text-leaf" },
    Pending: { label: "Payment pending", icon: "clock", classes: "bg-lamp-wash text-lamp-ink" },
    Cancelled: { label: "Cancelled", icon: "cross", classes: "bg-alarm-wash text-alarm" },
};

/** @param {{ status: "Paid" | "Pending" | "Cancelled" }} props */
export default function StatusChip({ status }) {
    const { label, icon, classes } = STATUSES[status] ?? {
        label: status,
        icon: "info",
        classes: "bg-mist text-ink-soft",
    };
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-base font-semibold leading-tight ${classes}`}>
            <Icon name={icon} className="h-4 w-4" />
            {label}
        </span>
    );
}
