interface RejectedRequestPayload {
  status: number;
  data: {
    error: string;
    statusCode: number;
    message: string;
  }
}

export { type RejectedRequestPayload };
