import { appApi } from "./api";
import { endpoints, methods, storageKeys } from "~/app/types/enums";
import { setCredentials } from "../store/slices/auth.slice";
import { appStorage } from "../../modules/storage";
import { type AppDispatch } from "~/app/types"
import type {
  UserSignUpResponseDto,
  UserSignUpRequestDto,
  UserSignInResponseDto,
  UserSignInRequestDto,
  UserDto,
} from "~/app/types";


const saveCredentials = async (response: Promise<{data: UserSignInResponseDto | UserSignUpResponseDto}>, dispatch: AppDispatch) => {
  const { data } = await response;
  
  dispatch(setCredentials(data));
  appStorage.setItem(storageKeys.AUTH, JSON.stringify(data));
}

const authApi = appApi.injectEndpoints({
  endpoints: (build) => ({
    signUp: build.mutation<UserSignUpResponseDto, UserSignUpRequestDto>({
      query: (body) => ({
        url: endpoints.SIGN_UP,
        method: methods.POST,
        body
      }),
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        saveCredentials(queryFulfilled, dispatch);
      }
    }),
    signIn: build.mutation<UserSignInResponseDto, UserSignInRequestDto>({
      query: (body) => ({
        url: endpoints.SIGN_IN,
        method: methods.POST,
        body
      }),
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        saveCredentials(queryFulfilled, dispatch);
      }
    }),
    getCurrentUser: build.query<UserDto, void>({
      query: () => ({
        url: endpoints.USER,
      })
    })
  })
});

const { useSignUpMutation, useSignInMutation, useGetCurrentUserQuery } = authApi;

export { useGetCurrentUserQuery, useSignInMutation, useSignUpMutation, authApi }