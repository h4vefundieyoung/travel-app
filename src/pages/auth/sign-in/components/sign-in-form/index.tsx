import { useCallback, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { AppInput, AuthForm } from "~/common/components";
import { routes } from "~/app/types/enums";

const SignInForm = () => {
  const navigate = useNavigate();

  const onSubmit = useCallback((e: FormEvent) => {
    e.preventDefault();
    navigate(routes.ROOT);
  }, [navigate]);

  return (
    <AuthForm
      onSubmit={onSubmit}
      className="sign-in-form"
      submitTestId="auth-submit"
      title="Sign In"
      submitButtonText="Sign In"
      caption="Don't have an account?"
      linkCaption="Sign up"
      linkProps={{
        "data-test-id": "auth-sign-up-link",
        to: routes.SIGN_UP,
        className: "sign-in-form__link",
      }}
    >
      <AppInput required heading="Email" data-test-id="auth-email" name="email" type="email" />
      <AppInput
        required
        minLength={3}
        maxLength={20}
        heading="Password"
        data-test-id="auth-password"
        name="password"
        type="password"
        autoComplete="new-password" />
    </AuthForm>
  )
};

export { SignInForm }
