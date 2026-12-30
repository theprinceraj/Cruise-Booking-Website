import { useEffect } from "react";

const SITE_NAME = "Lenin Cruise";

export const usePageTitle = (title) => {
    useEffect(() => {
        document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
    }, [title]);
};
