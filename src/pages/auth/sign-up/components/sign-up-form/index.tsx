import { useCallback, type FormEvent, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";

import { AppInput, AuthForm } from "~/common/components";
import { routes } from "~/app/types/enums";
import { useSignUpMutation } from "~/common/hooks";

const SignUpForm = () => {
  const navigate = useNavigate();
  const [signUp, requestStatus] = useSignUpMutation();
  const [{ fullName, email, password }, setFormState] = useState({ 
    email: "", 
    fullName: "", 
    password: "" 
  });

  const onSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();
    
    await signUp({ email, fullName, password }).unwrap();
    navigate(routes.ROOT);
  }, [navigate, signUp, email, fullName, password]);

  const changeHandler = useCallback(({ target: { name, value } }: ChangeEvent<HTMLFormElement>) => {
    setFormState((state) => {
      return {...state, [name]: value }
    });
  }, [setFormState]);

  return (
    <AuthForm
      onSubmit={onSubmit}
      onChange={changeHandler}
      loading={requestStatus.isLoading}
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
      <AppInput required heading="Full name" data-test-id="auth-full-name" name="fullName" type="text"/>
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