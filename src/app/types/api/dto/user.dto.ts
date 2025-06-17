interface UserDto {
  id: string;
  fullName: string;
  email: string;
  createdAt: string;
}

interface UserSignUpRequestDto extends Pick<UserDto, "fullName" | "email"> {
  password: string;
}

type UserSignInResponseDto = {
  token: string;
  user: UserDto;
};

type UserSignInRequestDto = Pick<UserSignUpRequestDto, "email" | "password">

type UserSignUpResponseDto = UserSignInResponseDto;

export type { UserDto, UserSignUpRequestDto, UserSignInRequestDto, UserSignInResponseDto, UserSignUpResponseDto }