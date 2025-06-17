import { Link, type LinkProps } from "react-router-dom";
import { type FormHTMLAttributes, type PropsWithChildren } from "react";

import { AppButton, AppLoader } from "~/common/components";
import "./index.css";

interface AuthFormProps extends PropsWithChildren<FormHTMLAttributes<HTMLFormElement>> {
      title: string;
      submitTestId: string;
      submitButtonText: string;
      caption: string;
      linkProps: LinkProps & { "data-test-id": string };
      linkCaption: string;
      loading: boolean;
};

const AuthForm = (props: AuthFormProps) => {
      const { children, title, className, submitTestId, submitButtonText, caption, linkProps, linkCaption, loading, ...formProps } = props;
      const formClasses = className ? className.concat(" app-form") : "app-form";
      const linkClassName = linkProps.className ? linkProps.className.concat(" app-form-link") : linkProps.className;

      const submitButtonState = loading ? <AppLoader /> : submitButtonText;

      return (
            <>
                  <form {...formProps} className={formClasses} autoComplete="off">
                        <h2 className="app-form__title">{title}</h2>
                        {children}
                        <AppButton data-test-id={submitTestId} type="submit">
                              {submitButtonState}
                        </AppButton>
                  </form>
                  <span>
                        {caption + " "}
                        <Link {...linkProps} className={linkClassName}>{linkCaption}</Link>
                  </span>
            </>
      )
};

export { AuthForm }
