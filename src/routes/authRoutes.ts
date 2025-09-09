import { Router } from "express";
import authController from "../controllers/auth.controller";
import bookingController from "../controllers/booking.controller";
import { authMiddleware } from "../middlewares/authMiddleware";
const router = Router();

// Define auth routes here
router.post("/register", authController.register);
router.post("/login", authController.login);

//booking routes
router.post("/", authMiddleware, bookingController.createBooking);

export default router;
