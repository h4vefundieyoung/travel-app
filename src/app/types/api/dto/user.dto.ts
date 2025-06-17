interface UserDto {
  id: string;
  fullName: string;
  email: string;
  createdAt: string;
}

interface UserSignUpRequestDto extends Pick<UserDto, "fullName" | "email"> {
  password: string;
}

type UserSignUpResponseDto = {
  token: string;
  user: UserDto;
};

type UserSignInRequestDto = Pick<UserSignUpRequestDto, "email" | "password">

type UserSignInResponseDto = UserSignUpResponseDto;

export type { UserDto, UserSignUpRequestDto, UserSignInRequestDto, UserSignInResponseDto, UserSignUpResponseDto }