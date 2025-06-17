import { appApi } from "./api";
import { endpoints, methods } from "../types/enums";
import { setCredentials } from "../store/slices/auth.slice";

import type {
  UserSignUpResponseDto,
  UserSignUpRequestDto,
  UserSignInResponseDto,
  UserSignInRequestDto,
  UserDto,
} from "../types";

const authApi = appApi.injectEndpoints({
  endpoints: (build) => ({
    signUp: build.mutation<UserSignUpResponseDto, UserSignUpRequestDto>({
      query: (body) => ({
        url: endpoints.SIGN_UP,
        method: methods.POST,
        body
      }),
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        const { data } = await queryFulfilled;
        dispatch(setCredentials(data));
      }
    }),
    signIn: build.mutation<UserSignInResponseDto, UserSignInRequestDto>({
      query: (body) => ({
        url: endpoints.SIGN_IN,
        method: methods.POST,
        body
      }),
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        const { data } = await queryFulfilled;
        dispatch(setCredentials(data));
      }
    }),
    getCurrentUser: build.query<UserDto, void>({
      query: () => ({
        url: endpoints.USER,
      })
    })
  })
});

export const { useSignUpMutation, useSignInMutation, useGetCurrentUserQuery } = authApi;
