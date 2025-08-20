import styled from "styled-components";

export const StyledField = styled.div<{ $multiHorizontal?: boolean; }>`
    padding: 4px;
  ${({ $multiHorizontal }) => {
    if ($multiHorizontal) {
      return `
         display: flex;
         gap: 4px;
      `;
    }
    return "";
  }}
  
  label {
    user-select: none;
    display: flex;
    align-items: center;
    gap: 4px;
  }
  `;

export const StyledSaveButton = styled.button`
  `