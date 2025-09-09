import { Request, Response, NextFunction } from "express";

// A utility to wrap async route handlers and pass errors to Express error handler
type AsyncHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<void | Response<any>>;

export const asyncHandler = (fn: AsyncHandler) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
