import { BookingInput } from "../types/auth";
import logger from "../utils/logger";
import prisma from "../config/db";
import { SlotStatus } from "@prisma/client";

const bookingService = {
  createBooking: async ({
    userId,
    slotId,
    startTime,
    endTime,
  }: BookingInput) => {
    return prisma.$transaction(async (tx) => {
      //check for overlapping bookings
      const overlappingBookings = await tx.booking.findFirst({
        where: {
          slotId,
          OR: [
            {
              startTime: {
                lt: endTime,
              },
              endTime: {
                gt: startTime,
              },
            },
          ],
        },
      });
      if (overlappingBookings) {
        logger.warn(`Booking overlap for slot ${slotId}`);
        throw new Error("Slot is already booked for the selected time range");
      }
      //Lock and update unsing optimistic locking concurrency control
      const updatedSlot = await tx.parkingSlot.updateMany({
        where: { id: slotId, status: SlotStatus.AVAILABLE },
        data: { status: SlotStatus.RESERVED, version: { increment: 1 } },
      });

      //means the slot got booked by some other transaction concurrently
      if (updatedSlot.count === 0) {
        logger.warn(`Slot ${slotId} could not be reserved (already taken)`);
        throw new Error("Slot is not available");
      }
      //create new booking
      const newBooking = await tx.booking.create({
        data: {
          userId,
          slotId,
          startTime,
          endTime,
        },
      });

      logger.info(`Booking created for user ${userId} on slot ${slotId}`);
      return newBooking;
    });
  },
  getMyBookings: async (user: string) => {
    const myBookings = await prisma.booking.findMany({
      where: { userId: user },
      include: { slot: { include: { lot: true } } },
      orderBy: { createdAt: "desc" },
    });
    return myBookings.length ? myBookings : [];
  },
};

export default bookingService;
