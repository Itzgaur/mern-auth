import { ErrorRequestHandler, NextFunction, Response } from "express";
import * as httpError from "../constants/httpErrorCodes";
import z, { ZodError } from "zod";
import AppError from "../utils/AppError";

export const globalErrorHandler: ErrorRequestHandler = (
  error,
  req,
  res,
  next
) => {
  console.log(error);
  console.log(`---------------------`);
  console.log(`req path is ${req.path}`);

  if (error instanceof ZodError) return handleZodError(res, error);

  if (error instanceof AppError) return handleAppError(res, error);
  res
    .status(httpError.INTERNAL_SERVER_ERROR)
    .send(error.message || "Something went wrong");
};

function handleZodError(res: Response, error: z.ZodError) {
  const errors = error.issues.map((err) => ({
    path: err.path,
    message: err.message,
  }));

  res.status(httpError.BAD_REQUEST).json({
    errors,
    message: error.message,
  });
}

function handleAppError(res: Response, error: AppError) {
  res.status(error.statusCode).json({
    message: error.message,
    errorCode: error.errorCode,
  });
}
