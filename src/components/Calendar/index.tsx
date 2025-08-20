import { observer } from "mobx-react-lite";
import { StyledLayout, StyledMonthSelectWrapper } from "components/Calendar/styled";
import MonthSelect from "components/Calendar/components/MonthSelect";
import CalendarGrid from "components/Calendar/components/CalendarGrid";

const Calendar = () => {

  return (
    <StyledLayout>
      <StyledMonthSelectWrapper>
        <MonthSelect />
      </StyledMonthSelectWrapper>
      <CalendarGrid />
    </StyledLayout>
  );
};

export default observer(Calendar);