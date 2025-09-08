import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import logger from "../utils/logger";
const JWT_SECRET =
  process.env.JWT_SECRET || "supperSexxyyy$eCRReTT321323#$#53%#%";

interface JwtPayload {
  id: string;
  email: string;
}

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      logger.warn("Auth failed: No authorization header provided");
      return res
        .status(401)
        .json({ success: false, message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      logger.warn("Auth failed: Malformed authorization header");
      return res
        .status(401)
        .json({ success: false, message: "Invalid token format" });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    // Attach user info to req
    req.user = decoded;

    logger.info(`Auth success: ${decoded.email}`);
    next();
  } catch (err: any) {
    logger.error(`Auth middleware error: ${err.message}`);
    res.status(401).json({ success: false, message: "Unauthorized" });
  }
}
