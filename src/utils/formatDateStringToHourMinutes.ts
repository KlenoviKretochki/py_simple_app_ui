import { format } from "date-fns";

const formatDateStringToHourMinutes = (date: Date | string | null | undefined): string | null => {
    if (!date) {
        return null;
    }
    const _date = typeof date === "string" ? new Date(date) : date;
    return format(date, "HH:mm");
};

export default formatDateStringToHourMinutes;