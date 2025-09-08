import { Request, Response } from "express";
import authService from "../services/auth.service";
import logger from "../utils/logger";
import { asyncHandler } from "../utils/asyncHandler";

const authController = {
  /**
   * POST /api/auth/register
   */
  register: asyncHandler(async (req: Request, res: Response) => {
    const { name, email, password } = req.body as {
      name: string;
      email: string;
      password: string;
    };
    const token = await authService.registerUser(name, email, password);
    res.status(201).json({ success: true, token });
  }),

  /**
   * POST /api/auth/login
   */
  login: asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body as { email: string; password: string };
    const token = await authService.loginUser(email, password);
    res.status(200).json({ success: true, token });
  }),
};

export default authController;
