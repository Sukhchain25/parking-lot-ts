import prisma from "../config/db";
import { ParkingLot } from "@prisma/client";
import logger from "../utils/logger";

interface LotInput {
  name: string;
  location: string;
}

const createLotsBulk = async (lots: { name: string; location: string }[]) => {
  return prisma.parkingLot.createMany({
    data: lots,
    skipDuplicates: true,
  });
};

const getAllLots = async (): Promise<ParkingLot[]> => {
  logger.info("Fetching all parking lots");
  return prisma.parkingLot.findMany({ include: { slots: true } });
};

const getLotById = async (id: string): Promise<ParkingLot | null> => {
  logger.info(`Fetching parking lot with id: ${id}`);
  return prisma.parkingLot.findUnique({
    where: { id },
    include: { slots: true },
  });
};

const updateLot = async (
  id: string,
  data: Partial<LotInput>
): Promise<ParkingLot> => {
  logger.info(`Updating parking lot ${id}`);
  return prisma.parkingLot.update({
    where: { id },
    data,
  });
};

const deleteLot = async (id: string): Promise<void> => {
  logger.info(`Deleting parking lot ${id}`);
  await prisma.parkingLot.delete({ where: { id } });
};

export default {
  createLotsBulk,
  getAllLots,
  getLotById,
  updateLot,
  deleteLot,
};
