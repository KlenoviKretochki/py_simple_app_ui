import styled from "styled-components";

export const StyledGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    grid-template-rows: repeat(5, 1fr);
    flex-grow: 1;
    border: 1px solid #000;
`;