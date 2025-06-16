import { AppPage } from "~/common/components";
import { SignInForm } from "./components/sign-in-form";

const SignInPage = () => {
  return (
    <AppPage className="sign-in-page">
      <SignInForm />
    </AppPage>
  )
}

export { SignInPage }