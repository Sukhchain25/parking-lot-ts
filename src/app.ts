import express from "express";
import bodyParser from "body-parser";
import router from "./routes/routes";
import { errorHandler } from "./middlewares/errorHandler";

// import router from "./routes";

const app = express();
app.use(bodyParser.json());
app.use("/api", router);
app.use(errorHandler);

export default app;
