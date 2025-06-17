import { type AppStore } from "~/app/store";

type AppRootState = ReturnType<AppStore["getState"]>;
type AppDispatch = AppStore["dispatch"];

export type { AppRootState, AppDispatch, AppStore }