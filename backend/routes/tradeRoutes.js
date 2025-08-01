import express from "express";
import {
  placeTrade,
  getUserTrades,
  cancelTrade,
} from "../controllers/tradeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, placeTrade);
router.get("/", protect, getUserTrades);
router.put("/cancel/:id", protect, cancelTrade);

export default router;
