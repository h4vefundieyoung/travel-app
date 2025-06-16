import { useCallback, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { AppInput, AuthForm } from "~/common/components";
import { routes } from "~/app/types/enums";

const SignUpForm = () => {
  const navigate = useNavigate();

  const onSubmit = useCallback((e: FormEvent) => {
    e.preventDefault();
    navigate(routes.ROOT);
  }, [navigate]);

  return (
    <AuthForm
      onSubmit={onSubmit}
      className="sign-up-form"
      submitTestId="auth-submit"
      title="Sign Up"
      submitButtonText="Sign Up"
      caption="Already have an account?"
      linkCaption="Sign In"
      linkProps={{
        "data-test-id": "auth-sign-in-link",
        to: routes.SIGN_IN,
        className: "sign-up-form__link"
      }}
    >
      <AppInput required heading="Full name" data-test-id="auth-full-name" name="full-name" type="text" />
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

export { SignUpForm }