import styled from "styled-components";

export const StyledDateCard = styled.div`
    width: 100%;
    height: 100%;
    border: 1px solid #000;
    display: flex;
`;

export const StyledDateCardDay = styled.div<{ $isHoliday: boolean; }>`
  width: 32px;
  background: ${({ $isHoliday }) => $isHoliday ? "#b6f038" : "#b1c9dd"};
  display: flex;
    align-items: center;
    justify-content: center;
`;

