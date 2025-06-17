import { useDispatch } from "react-redux";

import { type AppDispatch } from "~/app/types/store";

const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export { useAppDispatch }