import { type ButtonHTMLAttributes, type PropsWithChildren } from "react";

import "./index.css";

const AppButton = ({ children, className, ...buttonAttributes }: PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>) => {
  const classes = className ? className.concat(" button") : "button";

  return (
    <button {...buttonAttributes} className={classes}>
        {children}
    </button>
  )
}

export { AppButton }