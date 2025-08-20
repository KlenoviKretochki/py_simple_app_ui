import { observer } from "mobx-react-lite";
import { StyledGrid } from "components/Calendar/components/CalendarGrid/styled";
import { times } from "ramda";
import DateCard from "components/Calendar/components/CalendarGrid/components/DateCard";
import { calendarStore } from "components/Calendar/CalendarStore";

const CalendarGrid = () => {
    const { weekday, dateList } = calendarStore.selectedMonthParams;
    return (
      <StyledGrid>
          {times((index) => {
              return (
                <DateCard key={`emptyDay_${index}`} />
              );
          }, weekday - 1)}
          {dateList.map((item, index) => {
              return (
                <DateCard key={index} dateListItem={item} />
              );
          })}
      </StyledGrid>
    );
};

export default observer(CalendarGrid);