"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const logger_1 = __importDefault(require("../utils/logger"));
const db_1 = __importDefault(require("../config/db"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";
const authService = {
    registerUser: async (name, email, password) => {
        try {
            // Registration logic here
            const existingUser = await db_1.default.user.findUnique({ where: { email } });
            if (existingUser) {
                logger_1.default.warn(`Register failed: Email already exists (${email})`);
                throw new Error("Email already in use");
            }
            const hashedPassword = await bcryptjs_1.default.hash(password, 10);
            const user = await db_1.default.user.create({
                data: { name, email, password: hashedPassword },
            });
            logger_1.default.info(`User created in DB: ${email} (ID: ${user.id})`);
            return authService.generateToken({ id: user.id, email: user.email });
        }
        catch (error) {
            logger_1.default.error(`Registration error: ${error.message}`);
            throw error;
        }
    },
    loginUser: async (email, password) => {
        try {
            const user = await db_1.default.user.findUnique({ where: { email } });
            if (!user) {
                logger_1.default.warn(`Login failed: User not found (${email})`);
                throw new Error("Invalid credentials");
            }
            const validPassword = await bcryptjs_1.default.compare(password, user.password);
            if (!validPassword) {
                logger_1.default.warn(`Login failed: Invalid password (${email})`);
                throw new Error("Invalid credentials");
            }
        }
        catch (error) { }
    },
    /**
     * Generate JWT token
     */
    generateToken: async (payload) => {
        return jsonwebtoken_1.default.sign(payload, JWT_SECRET, { expiresIn: "15m" });
    },
    verifyToken: (token) => {
        try {
            return jsonwebtoken_1.default.verify(token, JWT_SECRET);
        }
        catch (err) {
            logger_1.default.error(`Token verification failed: ${err.message}`);
            throw new Error("Invalid or expired token");
        }
    },
};
exports.default = authService;
//# sourceMappingURL=auth.service.js.map