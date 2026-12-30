import Icon from "./Icon.jsx";

const TONES = {
    error: { classes: "bg-alarm-wash text-alarm ring-alarm/20", icon: "warning", role: "alert" },
    success: { classes: "bg-leaf-wash text-leaf ring-leaf/20", icon: "check", role: "status" },
    info: { classes: "bg-white text-ink shadow-field ring-mist-line", icon: "info", role: "status" },
};

/** @param {{ tone?: "error" | "success" | "info" }} props */
export default function Alert({ tone = "info", className = "", children }) {
    const { classes, icon, role } = TONES[tone];
    return (
        <div role={role} className={`flex items-start gap-3 rounded-2xl px-4 font-medium ring-1 ring-inset py-3 ${classes} ${className}`}>
            <Icon name={icon} className="mt-1 h-5 w-5" />
            <div className="min-w-0">{children}</div>
        </div>
    );
}
