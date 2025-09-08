"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const logger_1 = __importDefault(require("../utils/logger"));
const JWT_SECRET = process.env.JWT_SECRET || "supperSexxyyy$eCRReTT321323#$#53%#%";
function authMiddleware(req, res, next) {
    try {
        const authHeader = req.headers["authorization"];
        if (!authHeader) {
            logger_1.default.warn("Auth failed: No authorization header provided");
            return res
                .status(401)
                .json({ success: false, message: "No token provided" });
        }
        const token = authHeader.split(" ")[1];
        if (!token) {
            logger_1.default.warn("Auth failed: Malformed authorization header");
            return res
                .status(401)
                .json({ success: false, message: "Invalid token format" });
        }
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        // Attach user info to req
        req.user = decoded;
        logger_1.default.info(`Auth success: ${decoded.email}`);
        next();
    }
    catch (err) {
        logger_1.default.error(`Auth middleware error: ${err.message}`);
        res.status(401).json({ success: false, message: "Unauthorized" });
    }
}
//# sourceMappingURL=authMiddleware.js.map