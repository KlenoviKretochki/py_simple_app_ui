import { observer } from "mobx-react-lite";
import { times } from "ramda";
import { format } from "date-fns";
import { ru } from "date-fns/locale/ru";
import { StyledSelect } from "components/Calendar/components/MonthSelect/styled";
import { calendarStore } from "components/Calendar/CalendarStore";

const current = new Date();
const options = times((index) => {
  return <option key={index} value={index}>{format(new Date(current.getFullYear(), index, 1), "LLLL", { locale: ru })}</option>;
}, 12);

const MonthSelect = () => {

  return (
    <StyledSelect
      value={calendarStore.selectedMonthIndex}
      onChange={(event) => {
        calendarStore.setSelectedMonthIndex(parseInt(event.target.value))
      }}
    >
      {options}
    </StyledSelect>
  );
};

export default observer(MonthSelect);