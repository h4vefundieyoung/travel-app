import { type SelectHTMLAttributes, type PropsWithChildren } from "react";

import "./index.css";

interface AppSelectProps extends PropsWithChildren<SelectHTMLAttributes<HTMLSelectElement>> {
  description: string;
}

const AppSelect = ({ description, children, ...selectAttributes }: AppSelectProps) => {
  return (
    <label className="select">
      <span className="visually-hidden">{description}</span>
      <select {...selectAttributes}>
        {children}
      </select>
    </label>
  )
}

export { AppSelect }