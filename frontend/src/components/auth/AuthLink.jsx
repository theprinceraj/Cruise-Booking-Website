import { Link } from "react-router-dom";

export default function AuthLink(props) {
    return (
        <Link
            className="inline-flex min-h-11 items-center font-bold text-maroon underline underline-offset-4 hover:text-maroon-deep"
            {...props}
        />
    );
}
