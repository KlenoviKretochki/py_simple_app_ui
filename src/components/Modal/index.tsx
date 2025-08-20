import { FC, ReactNode } from "react";
import { createPortal } from "react-dom";
import { StyledBackground, StyledClose, StyledModal } from "components/Modal/styled";

interface IProps {
    onClose: () => void;
    children: ReactNode;
}

const Modal: FC<IProps> = ({ onClose, children }) => {


    return createPortal(
      <StyledBackground>
          <StyledModal>
              <StyledClose onClick={onClose} />
              {children}
          </StyledModal>
      </StyledBackground>,
      document.body
    );
};

export default Modal;