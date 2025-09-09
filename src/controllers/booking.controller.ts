import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import bookingService from "../services/booking.service";
import logger from "../utils/logger";

const bookingController = {
  // Controller methods will be defined here
  createBooking: asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
      const userId = req.user?.id;
      if (!userId) {
        return res
          .status(401)
          .json({ success: false, message: "Unauthorized" });
      }
      const { slotId, startTime, endTime } = req.body;
      if (!slotId || !startTime || !endTime) {
        return res
          .status(400)
          .json({ message: "slotId, startTime, and endTime are required" });
      }
      const booking = await bookingService.createBooking({
        userId,
        slotId,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
      });

      res.status(201).json({
        success: true,
        message: "Booking created successfully",
        data: booking,
      });
    }
  ),

  getMyBookings: asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
      const userId = req.user?.id;
      if (!userId) {
        return res
          .status(401)
          .json({ success: false, message: "Unauthorized" });
      }

      const myBookings = await bookingService.getMyBookings(userId);
      if (myBookings.length === 0) {
        logger.info(`No bookings found for user ${userId}`);
      }
      res.status(200).json({
        success: true,
        message: "Bookings fetched successfully",
        data: myBookings,
      });
    }
  ),
};

export default bookingController;
