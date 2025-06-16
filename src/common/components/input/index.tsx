import { type InputHTMLAttributes, type LabelHTMLAttributes  } from "react";

import './index.css';

interface AppInputProps extends InputHTMLAttributes<HTMLInputElement> {
  heading: string
  hiddenHeading?: boolean;
  labelAttributes?: LabelHTMLAttributes<HTMLLabelElement>
}

const AppInput = ({ heading, hiddenHeading, labelAttributes, ...inputAttributes }: AppInputProps) => {
  const labelClassName = labelAttributes?.className ? labelAttributes.className.concat(" input") : "input";
  const headingClassName = hiddenHeading ? "input__heading visually-hidden" : "input__heading";
  
  return (
    <label {...labelAttributes} className={labelClassName}>
      <span className={headingClassName}>{heading}</span>
      <input
        {...inputAttributes}
      />
    </label>
  )
}

export { AppInput }