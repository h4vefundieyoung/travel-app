import { AppHeader, AppFooter } from "./components";
import { AppRouter } from "../router";

const AppLayout = () => {
  return (
    <>
      <AppHeader />
      <AppRouter />
      <AppFooter />
    </>
  )
}

export { AppLayout }