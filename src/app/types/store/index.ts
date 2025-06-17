import { type AppStore } from "~/modules/store";

type AppRootState = ReturnType<AppStore["getState"]>;
type AppDispatch = AppStore["dispatch"];

export type { AppRootState, AppDispatch, AppStore }