/**
 * Boarding-ticket surface: a main piece and a tear-off stub.
 *
 * @param {{ stub: React.ReactNode, as?: string }} props
 */
export default function Ticket({ stub, as: Element = "article", className = "", children }) {
    return (
        <Element className={`flex flex-col [filter:drop-shadow(0_1px_1px_rgb(10_15_28/0.05))_drop-shadow(0_8px_16px_rgb(10_15_28/0.08))] sm:flex-row ${className}`}>
            <div className="ticket-main min-w-0 flex-1 rounded-t-3xl bg-white p-6 sm:rounded-l-3xl sm:rounded-tr-none">
                {children}
            </div>
            <div className="ticket-stub border-t-2 border-dashed border-mist-line bg-white p-6 max-sm:rounded-b-3xl sm:w-56 sm:rounded-r-3xl sm:border-l-2 sm:border-t-0">
                {stub}
            </div>
        </Element>
    );
}
