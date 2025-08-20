import { observer } from "mobx-react-lite";
import {
    StyledDateCard,
    StyledDateCardDay
} from "components/Calendar/components/CalendarGrid/components/DateCard/styled";
import { FC } from "react";
import { IDateListItem } from "components/Calendar/types";
import TaskList from "components/Calendar/components/CalendarGrid/components/DateCard/components/TaskList";

interface IProps {
    dateListItem?: IDateListItem;
}

const DateCard: FC<IProps> = ({ dateListItem }) => {

    if (!dateListItem) {
        return (
          <StyledDateCard />
        );
    }

    return (
      <StyledDateCard>
          <StyledDateCardDay $isHoliday={dateListItem.isHoliday}>
              <span>{dateListItem.date.getDate()}</span>
          </StyledDateCardDay>
          <TaskList date={dateListItem.date} />
      </StyledDateCard>
    );
};

export default observer(DateCard);