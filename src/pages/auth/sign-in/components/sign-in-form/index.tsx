import { useCallback, type FormEvent, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";

import { AppInput, AuthForm } from "~/common/components";
import { routes } from "~/app/types/enums";
import { useSignInMutation } from "~/common/hooks";

const SignInForm = () => {
  const navigate = useNavigate();
  const [signIn, requestStatus] = useSignInMutation();
  const [{ email, password }, setFormState] = useState({ email: "", password: "" });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await signIn({ email, password });
    navigate(routes.ROOT);
  };


  const changeHandler = useCallback(({ target: { name, value } }: ChangeEvent<HTMLFormElement>) => {
    setFormState((state) => {
      return { ...state, [name]: value }
    });
  }, [setFormState]);
  

  return (
    <AuthForm
      onSubmit={onSubmit}
      onChange={changeHandler}
      loading={requestStatus.isLoading}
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
      <AppInput required heading="Email" data-test-id="auth-email" name="email" type="email" defaultValue={email} />
      <AppInput
        defaultValue={password}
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
