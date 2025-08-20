import styled from "styled-components";
import { EPriorityLevel } from "components/Calendar/types";

export const StyledTaskList = styled.div`
  flex-grow: 1;
    display: flex;
    flex-direction: column;
`;

export const StyledTask = styled.div`
  display: flex;
    flex-direction: column;
    margin: 0 4px 4px;
    border: 1px solid #aba3a5;
`;

const priorityLevelToColorDict: Record<EPriorityLevel, string> = {
    [EPriorityLevel.low]: "#afd5de",
    [EPriorityLevel.middle]: "#e8c22e",
    [EPriorityLevel.high]: "#e86e2e"
}

export const StyledTaskTitle = styled.h4<{ $priorityLevel?: EPriorityLevel}>`
  background: ${({ $priorityLevel }) => {
      return $priorityLevel ? priorityLevelToColorDict[$priorityLevel] : "#eaf3f2";
  }};
`;

export const StyledTaskDescription = styled.div`
  
  `;

export const StyledTaskDateTime = styled.div`
  
  `

export const StyledAddButton = styled.button`
    height: 24px;
    width: 90%;
    margin: auto auto 4px;
`;