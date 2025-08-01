import mongoose from "mongoose";

const marketStatusSchema = new mongoose.Schema(
  {
    isMarketOpen: { type: Boolean, default: false },
    openTime: { type: String },
    closeTime: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("MarketStatus", marketStatusSchema);
