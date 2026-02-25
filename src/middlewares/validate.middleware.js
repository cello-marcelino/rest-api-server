import { AppError } from "../utils/appError.js";
import { HTTP_STATUS } from "../constants/httpStatus.js";

export function validateTaskBody(req, res, next) {
  const { title } = req.body;

  if (!title || typeof title !== "string") {
    throw new AppError(
      "Title must be a non-empty string",
      HTTP_STATUS.BAD_REQUEST,
    );
  }

  next();
}
