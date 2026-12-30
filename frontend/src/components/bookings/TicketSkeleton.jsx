import Ticket from "../ui/Ticket.jsx";

const Bar = ({ className }) => <div className={`animate-pulse rounded-lg bg-mist-deep ${className}`} />;

/** Holds a ticket's place while it loads. */
export default function TicketSkeleton({ className }) {
    return (
        <Ticket
            as="div"
            className={className}
            stub={
                <div className="space-y-3">
                    <Bar className="h-8 w-24" />
                    <Bar className="h-5 w-32" />
                    <Bar className="h-5 w-28" />
                </div>
            }>
            <Bar className="h-9 w-56 max-w-full" />
            <Bar className="mt-3 h-8 w-24 rounded-full" />
            <Bar className="mt-6 h-5 w-44" />
            <Bar className="mt-2 h-5 w-36" />
        </Ticket>
    );
}
