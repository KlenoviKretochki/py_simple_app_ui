
export interface IDateListItem {
    date: Date;
    isHoliday: boolean;
}

export interface ISelectedMonthParams {
    weekday: number;
    dateList: IDateListItem[]
}

export enum EPriorityLevel {
    low = 'low',
    middle = 'middle',
    high = 'high'
}

export interface ITask {
    id?: number;
    priorityLevel?: EPriorityLevel;
    dateTime: string;
    title: string;
    description?: string;
}