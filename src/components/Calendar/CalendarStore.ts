import { makeAutoObservable, reaction, runInAction } from "mobx";
import { eachDayOfInterval, isSameDay, isWeekend, lastDayOfMonth } from "date-fns";
import { ISelectedMonthParams, ITask } from "components/Calendar/types";
import api from "api";

class CalendarStore {
  constructor () {
    makeAutoObservable(this);

    reaction(
      () => this.selectedMonthIndex,
      () => {
        this.fetchTasksByMonth();
      },
      { fireImmediately: true }
    )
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
      weekday: current.getDay() || 7,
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

  fetchTasksByMonth = async () => {
    const date = new Date();
    date.setMonth(this.selectedMonthIndex);
    const data = await api.getTasksByMonth(date);
    runInAction(() => {
      this.taskList.push(...data);
    });
  }
}

export const calendarStore = new CalendarStore();