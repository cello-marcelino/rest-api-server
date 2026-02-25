import { env } from "../config/env.js";
import { errorResponse } from "../utils/response.js";

export function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.isOperational) {
    return errorResponse(res, err.message, err.statusCode);
  }

  if (env.nodeEnv === "development") {
    return errorResponse(res, err.message, 500);
  }

  return errorResponse(res, "Something went wrong", 500);
}
