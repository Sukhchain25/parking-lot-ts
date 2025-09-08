"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const auth_service_1 = __importDefault(require("../services/auth.service"));
const logger_1 = __importDefault(require("../utils/logger"));
const authController = {
    /**
     * POST /api/auth/register
     */
    register: async (req, res) => {
        const { name, email, password } = req.body;
        try {
            const token = await auth_service_1.default.registerUser(name, email, password);
            console.log("tokenn.  -----", token);
            logger_1.default.info(`User registered successfully: ${email}, token ---`);
            res.status(201).json({ success: true, token });
        }
        catch (err) {
            logger_1.default.error(`Register error for ${email}: ${err.message}`);
            res.status(400).json({ success: false, message: err.message });
        }
    },
    login: async (req, res) => {
        const { email, password } = req.body;
        try {
            const token = await auth_service_1.default.loginUser(email, password);
        }
        catch (err) { }
    },
};
exports.default = authController;
//# sourceMappingURL=auth.controller.js.map