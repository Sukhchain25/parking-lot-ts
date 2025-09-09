import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import lotService from "../services/lot.service";

const lotController = {
  createLotsBulk: asyncHandler(
    async (req: Request, res: Response): Promise<void> => {
      const { lots } = req.body;

      if (!Array.isArray(lots) || lots.length === 0) {
        res
          .status(400)
          .json({ success: false, message: "Lots array required" });
        return;
      }

      const createdLots = await lotService.createLotsBulk(lots);

      res.status(201).json({
        success: true,
        message: `${createdLots.count} lots created successfully`,
      });
    }
  ),

  getAllLots: asyncHandler(
    async (_req: Request, res: Response): Promise<Response | void> => {
      const lots = await lotService.getAllLots();
      res.status(200).json({
        success: true,
        message: "Parking lots fetched successfully",
        data: lots,
      });
    }
  ),

  getLotById: asyncHandler(
    async (req: Request, res: Response): Promise<Response | void> => {
      const { id } = req.params;
      const lot = await lotService.getLotById(id);
      if (!lot) {
        return res.status(404).json({
          success: false,
          message: "Parking lot not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Parking lot fetched successfully",
        data: lot,
      });
    }
  ),

  updateLot: asyncHandler(
    async (req: Request, res: Response): Promise<Response | void> => {
      const { id } = req.params;
      const { name, location } = req.body;

      const lot = await lotService.updateLot(id, { name, location });
      res.status(200).json({
        success: true,
        message: "Parking lot updated successfully",
        data: lot,
      });
    }
  ),

  deleteLot: asyncHandler(
    async (req: Request, res: Response): Promise<Response | void> => {
      const { id } = req.params;
      await lotService.deleteLot(id);

      res.status(200).json({
        success: true,
        message: "Parking lot deleted successfully",
      });
    }
  ),
};

export default lotController;
