import { type UserSignInResponseDto } from "../api/dto"

const isUserAuth = (d: unknown): d is UserSignInResponseDto => {
  return typeof d === "object" && d !== null && 
  "token" in d &&
  typeof d.token === "string" &&
  "user" in d
}

export { isUserAuth }