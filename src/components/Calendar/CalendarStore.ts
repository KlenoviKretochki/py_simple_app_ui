import { makeAutoObservable } from "mobx";
import { eachDayOfInterval, isSameDay, isWeekend, lastDayOfMonth } from "date-fns";
import { ISelectedMonthParams, ITask } from "components/Calendar/types";

class CalendarStore {
  constructor () {
    makeAutoObservable(this);
  }

  selectedMonthIndex = 0;
  setSelectedMonthIndex = (nextMonthIndex: number) => {
    this.selectedMonthIndex = nextMonthIndex;
  };

  get selectedMonthParams (): ISelectedMonthParams {
    const current = new Date();
    current.setMonth(this.selectedMonthIndex);
    current.setDate(1);

    return {
      weekday: current.getDay(),
      dateList: eachDayOfInterval({
        start: current,
        end: lastDayOfMonth(current)
      }).map((date) => {
        return {
          date,
          isHoliday: isWeekend(date)
        }
      })
    }
  }

  taskList: ITask[] = [];
  addTask = (task: ITask) => {
    this.taskList.push(task);
  };

  getTaskListByDate = (date: Date) => {
    return this.taskList.filter((task) => {
      return isSameDay(new Date(task.dateTime), date);
    });
  }
}

export const calendarStore = new CalendarStore();