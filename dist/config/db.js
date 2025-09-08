"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const logger_1 = __importDefault(require("../utils/logger"));
let prisma;
if (process.env.NODE_ENV === "production") {
    prisma = new client_1.PrismaClient();
}
else {
    // @ts-ignore
    if (!global.prisma) {
        // @ts-ignore
        global.prisma = new client_1.PrismaClient();
    }
    // @ts-ignore
    prisma = global.prisma;
}
// Log DB connection
prisma
    .$connect()
    .then(() => logger_1.default.info("Connected to the database successfully"))
    .catch((err) => logger_1.default.error(`Database connection error: ${err.message}`));
exports.default = prisma;
//# sourceMappingURL=db.js.map