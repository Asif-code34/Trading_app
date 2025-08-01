import mongoose from "mongoose";

const profitLossSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    trade: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trade",
      required: true,
    },
    profitOrLoss: { type: Number, required: true },
    type: { type: String, enum: ["profit", "loss"], required: true },
  },
  { timestamps: true }
);

export default mongoose.model("ProfitLoss", profitLossSchema);
