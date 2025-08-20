import { observer } from "mobx-react-lite";
import {
    StyledAddButton,
    StyledTask, StyledTaskDateTime, StyledTaskDescription,
    StyledTaskList, StyledTaskTitle
} from "components/Calendar/components/CalendarGrid/components/DateCard/components/TaskList/styled";
import formatDateStringToHourMinutes from "utils/formatDateStringToHourMinutes";
import { FC, useState } from "react";
import AddTaskModal from "components/Calendar/components/CalendarGrid/components/DateCard/components/AddTaskModal";
import { calendarStore } from "components/Calendar/CalendarStore";

interface IProps {
    date: Date;
}

const TaskList: FC<IProps> = ({ date }) => {
    const [showModal, setShowModal] = useState(false);

    return (
      <>
          <StyledTaskList>
              {calendarStore.getTaskListByDate(date).map((item) => {
                  return (
                    <StyledTask key={item.dateTime}>
                        <StyledTaskTitle $priorityLevel={item.priorityLevel}>{item.title}</StyledTaskTitle>
                        <StyledTaskDescription>
                            {item.description}
                        </StyledTaskDescription>
                        <StyledTaskDateTime>
                            {formatDateStringToHourMinutes(item.dateTime)}
                        </StyledTaskDateTime>
                    </StyledTask>
                  )
              })}
              <StyledAddButton onClick={() => setShowModal(true)}>
                  Добавить +
              </StyledAddButton>
          </StyledTaskList>
          {showModal ? (
            <AddTaskModal date={date} onClose={() => setShowModal(false)} />
          ) : null}
      </>
    );
};

export default observer(TaskList);