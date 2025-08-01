import mongoose from "mongoose";

const adminActivitySchema = new mongoose.Schema(
  {
    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    action: { type: String, required: true },
    details: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("AdminActivity", adminActivitySchema);
