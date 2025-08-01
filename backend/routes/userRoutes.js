import express from "express";
import {
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  deleteUserById,
} from "../controllers/userController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// @access: User
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);

// @access: Admin
router.get("/all", protect, adminOnly, getAllUsers);
router.delete("/:id", protect, adminOnly, deleteUserById);

export default router;
