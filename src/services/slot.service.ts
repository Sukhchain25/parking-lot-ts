import prisma from "../config/db";
import { ParkingSlot, SlotSize, SlotStatus } from "@prisma/client";
import logger from "../utils/logger";

interface SlotInput {
  lotId: string;
  size: SlotSize;
}

const createSlotsBulk = async (slots: { lotId: string; size: SlotSize }[]) => {
  return prisma.parkingSlot.createMany({
    data: slots,
    skipDuplicates: true,
  });
};

const getSlotsByLot = async (lotId: string): Promise<ParkingSlot[]> => {
  logger.info(`Fetching slots for lot ${lotId}`);
  return prisma.parkingSlot.findMany({ where: { lotId } });
};

const updateSlotStatus = async (
  slotId: string,
  status: SlotStatus
): Promise<ParkingSlot> => {
  logger.info(`Updating slot ${slotId} status to ${status}`);
  return prisma.parkingSlot.update({
    where: { id: slotId },
    data: { status },
  });
};

const deleteSlot = async (id: string): Promise<void> => {
  logger.info(`Deleting parking slot ${id}`);
  await prisma.parkingSlot.delete({ where: { id } });
};

export default {
  createSlotsBulk,
  getSlotsByLot,
  updateSlotStatus,
  deleteSlot,
};
