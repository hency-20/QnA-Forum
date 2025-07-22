import { Response } from "express";
export const successResponse = <T>(
  res: Response,
  data: T,
  message = "Success",
  statusCode = 200
) => {
  return res.status(statusCode).json({
    message,
    data,
  });
};

export const errorResponse = (
  res: Response,
  error: unknown,
  message = "Error",
  statusCode = 500
) => {
  return res.status(statusCode).json({
    message,
    error: error instanceof Error ? error.message : error,
  });
};
