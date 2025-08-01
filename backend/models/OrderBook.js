import mongoose from "mongoose";

const orderBookSchema = new mongoose.Schema(
  {
    stock: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stock",
      required: true,
    },
    buyOrders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Trade" }],
    sellOrders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Trade" }],
  },
  { timestamps: true }
);

export default mongoose.model("OrderBook", orderBookSchema);
