import { PrismaClient } from "@prisma/client";
import logger from "../utils/logger";

let prisma: PrismaClient;

if (process.env.NODE_ENV === "production") {
  prisma = new PrismaClient();
} else {
  // @ts-ignore
  if (!global.prisma) {
    // @ts-ignore
    global.prisma = new PrismaClient();
  }
  // @ts-ignore
  prisma = global.prisma;
}

// Log DB connection
prisma
  .$connect()
  .then(() => logger.info("Connected to the database successfully"))
  .catch((err: any) =>
    logger.error(`Database connection error: ${err.message}`)
  );

export default prisma;
