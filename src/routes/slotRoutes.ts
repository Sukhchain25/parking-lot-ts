import { Router } from "express";
import slotController from "../controllers/slot.controller";

const router = Router();

router.post("/", slotController.createSlotsBulk);
router.get("/:id", slotController.getSlotsByLotId);
router.put("/:id", slotController.updateSlotStatus);
router.delete("/:id", slotController.deleteSlot);

export default router;
