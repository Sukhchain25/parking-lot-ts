import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import slotService from "../services/slot.service";

const slotController = {
  createSlotsBulk: asyncHandler(
    async (req: Request, res: Response): Promise<void> => {
      const { slots } = req.body; // array of { lotId, size }

      if (!Array.isArray(slots) || slots.length === 0) {
        res
          .status(400)
          .json({ success: false, message: "Slots array required" });
        return;
      }

      const createdSlots = await slotService.createSlotsBulk(slots);

      res.status(201).json({
        success: true,
        message: `${createdSlots.count} slots created successfully`,
      });
    }
  ),

  getSlotsByLotId: asyncHandler(
    async (req: Request, res: Response): Promise<Response | void> => {
      const { lotId } = req.params;
      const slots = await slotService.getSlotsByLot(lotId);

      res.status(200).json({
        success: true,
        message: "Parking slots fetched successfully",
        data: slots,
      });
    }
  ),

  updateSlotStatus: asyncHandler(
    async (req: Request, res: Response): Promise<Response | void> => {
      const { slotId } = req.params;
      const { status } = req.body;

      const slot = await slotService.updateSlotStatus(slotId, status);
      res.status(200).json({
        success: true,
        message: "Parking slot updated successfully",
        data: slot,
      });
    }
  ),

  deleteSlot: asyncHandler(
    async (req: Request, res: Response): Promise<Response | void> => {
      const { slotId } = req.params;
      await slotService.deleteSlot(slotId);

      res.status(200).json({
        success: true,
        message: "Parking slot deleted successfully",
      });
    }
  ),
};

export default slotController;
