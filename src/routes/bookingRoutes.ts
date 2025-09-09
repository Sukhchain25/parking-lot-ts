import { Router } from "express";
import bookingController from "../controllers/booking.controller";
import { authMiddleware } from "../middlewares/authMiddleware";
const router = Router();

//booking routes
router.post("/", authMiddleware, bookingController.createBooking);
router.post("/my", authMiddleware, bookingController.getMyBookings);

export default router;
