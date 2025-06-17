import { useSelector } from "react-redux";

import { type AppRootState } from "~/app/types";

const useAppSelector = useSelector<AppRootState>;

const useSelectUserAuth = () => useAppSelector((state) => state.auth) as AppRootState["auth"];

export { useAppSelector, useSelectUserAuth }