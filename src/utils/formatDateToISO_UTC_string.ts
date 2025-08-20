import { fromZonedTime } from "date-fns-tz";

const formatDateToISO_UTC_string = (date: Date | null | undefined): string | null => {
    if (!date) {
        return null;
    }
    return fromZonedTime(date, Intl.DateTimeFormat().resolvedOptions().timeZone).toISOString();
};

export default formatDateToISO_UTC_string;