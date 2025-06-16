import { type PropsWithChildren } from "react";
import "./index.css";

interface AppModalProps extends PropsWithChildren {
  isOpen: boolean;
}

const AppModal = ({ isOpen, children }: AppModalProps) => {
  return (
  isOpen && <div className="modal">
    {children}
  </div>)
}

export { AppModal }