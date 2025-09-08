import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../config/db"; // Prisma client
import logger from "../utils/logger";

const JWT_SECRET = process.env.JWT_SECRET!;

interface JwtPayload {
  id: number | string;
  email: string;
}

const authService = {
  registerUser: async (
    name: string,
    email: string,
    password: string
  ): Promise<string> => {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      logger.warn(`Register failed: Email already exists (${email})`);
      throw new Error("Email already in use");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });

    logger.info(`User created in DB: ${email} (ID: ${user.id})`);
    return authService.generateToken({ id: user.id, email: user.email });
  },

  loginUser: async (email: string, password: string): Promise<string> => {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      logger.warn(`Login failed: User not found (${email})`);
      throw new Error("Invalid credentials");
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      logger.warn(`Login failed: Invalid password (${email})`);
      throw new Error("Invalid credentials");
    }

    logger.info(`User authenticated: ${email} (ID: ${user.id})`);
    return authService.generateToken({ id: user.id, email: user.email });
  },

  generateToken: (payload: JwtPayload): string => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: "15m" });
  },

  verifyToken: (token: string): JwtPayload => {
    try {
      return jwt.verify(token, JWT_SECRET) as JwtPayload;
    } catch (err: any) {
      logger.error(`Token verification failed: ${err.message}`);
      throw new Error("Invalid or expired token");
    }
  },
};

export default authService;
