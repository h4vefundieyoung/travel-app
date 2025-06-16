import { AppPage } from "~/common/components";
import { SignUpForm } from "./components/sign-up-form";

const SignUpPage = () => {
  return (
    <AppPage className="sign-up-page">
      <SignUpForm />
    </AppPage>
  )
}

export { SignUpPage }