import express from "express";
import bodyParser from "body-parser";
import authRouter from "./routes/authRoutes";
import bookingRoutes from "./routes/bookingRoutes";
import lotsRoutes from "./routes/lotRoutes";
import slotRoutes from "./routes/slotRoutes";
import { errorHandler } from "./middlewares/errorHandler";

// import router from "./routes";

const app = express();
app.use(bodyParser.json());
app.use("/api/auth", authRouter);
app.use("/api/booking", bookingRoutes);
app.use("/api/lots", lotsRoutes);
app.use("/api/slots", slotRoutes);
app.use(errorHandler);

export default app;
