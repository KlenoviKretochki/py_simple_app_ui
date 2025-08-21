import { ITask } from "components/Calendar/types";
import formatDateToISO_UTC_string from "utils/formatDateToISO_UTC_string";

class Api {
    private path = process.env.API_PATH;
    private async request (input: RequestInfo | URL, init?: RequestInit): Promise<any | void> {
        const response = await fetch(`${this.path}${input}`, init);
        if (!response.ok) {
            let data;
            try {
                data = await response.json();
            } catch (e) {
                try {
                    data = await response.text();
                } catch (e) {

                }
            }
            console.error(data);
            return;
        }
        let returnData;
        switch ((init?.headers as Record<string, string>)?.['Accept']) {
            case "text/plain":
                returnData = await response.text();
                break;
            default:
                returnData = await response.json();
        }
        return returnData;
    }

    addTask = (task: ITask) => {
        return this.request("/calendar/tasks/create", {
            method: "POST",
            body: JSON.stringify(task),
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
        })
    }

    getTasksByMonth = (date: Date) => {
        const query = new URLSearchParams({
            date: formatDateToISO_UTC_string(date)!,
            type: 'month'
        });
        return this.request(`/calendar/tasks?${query}`, {

            headers: {
                'Accept': 'application/json',
            },
        });
    }
}

const api = new Api();
export default api;