import styled, { css } from "styled-components";
import CloseIcon from './close.png';

export const StyledBackground = styled.div`
  position: fixed;
    background: rgb(123, 121, 121, 0.7);
    inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  `;

export const StyledModal = styled.div<{ $width?: number; $height?: number; }>`
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  position: relative;
  ${({ $width, $height }) => {
    return css`
        width: ${$width ?? 300}px;
        $height: ${$height ?? 200}px;
    `;
  }}
`;

export const StyledClose = styled.div`
   background: url(${CloseIcon});
  background-size: contain;
    position: absolute;
  top: 6px;
  right: 6px;
  width: 16px;
  height: 16px;
  cursor: pointer;
`;