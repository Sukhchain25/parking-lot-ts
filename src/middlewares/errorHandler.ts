// middlewares/errorHandler.ts
import { Request, Response, NextFunction } from "express";
import logger from "../utils/logger";

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (err instanceof Error) {
    logger.error(`[${req.method} ${req.path}] ${err.message}`);
    res.status(400).json({ success: false, message: err.message }); // JSON response
  } else {
    logger.error(`[${req.method} ${req.path}] Unknown error`);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
