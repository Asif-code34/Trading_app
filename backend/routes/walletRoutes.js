import express from "express";
import {
  getWallet,
  addFundsToWallet,
  deductFundsFromWallet,
} from "../controllers/walletController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Get wallet details
router.get("/", protect, getWallet);

// ✅ Add funds
router.post("/add", protect, addFundsToWallet);

// ✅ Deduct funds
router.post("/deduct", protect, deductFundsFromWallet);

export default router;
