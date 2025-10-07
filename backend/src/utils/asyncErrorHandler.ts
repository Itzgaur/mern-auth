import { NextFunction, Request, Response } from "express";

type controllerType = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<any>;

const asyncErrorHandler = (
  controller: controllerType
): controllerType => {
  return async (req, res, next) => {
    try {
      await controller(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};

export default asyncErrorHandler;
