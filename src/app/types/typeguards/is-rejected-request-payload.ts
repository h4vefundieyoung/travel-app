import { type RejectedRequestPayload } from "../http/rejected-request"

const isRejectedRequestPayload = (payload: unknown): payload is RejectedRequestPayload => {
    return (
      typeof payload === "object" &&
      payload !== null &&
      "status" in payload &&
      typeof payload.status === "number" &&
      "data" in payload &&
      typeof payload.data === "object" &&
      payload.data !== null &&
      "error" in payload.data &&
      typeof payload.data.error === "string" &&
      "statusCode" in payload.data &&
      typeof payload.data.statusCode === "number" &&
      "message" in payload.data &&
      typeof payload.data.message === "string"
  )
}

export { isRejectedRequestPayload }