import { Router } from "express";
import lotController from "../controllers/lot.controller";

const router = Router();

router.post("/", lotController.createLotsBulk);
router.get("/", lotController.getAllLots);
router.get("/:id", lotController.getLotById);
router.put("/:id", lotController.updateLot);
router.delete("/:id", lotController.deleteLot);

export default router;
