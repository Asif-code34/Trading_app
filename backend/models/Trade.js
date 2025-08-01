import mongoose from "mongoose";

const tradeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    stock: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stock",
      required: true,
    },
    type: { type: String, enum: ["buy", "sell"], required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "executed", "cancelled"],
      default: "pending",
    },
    orderType: {
      type: String,
      enum: ["market", "limit"],
      default: "market",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Trade", tradeSchema);
