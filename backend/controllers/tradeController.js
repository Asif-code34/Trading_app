import Trade from "../models/Trade.js";
import Stock from "../models/Stock.js";

// Create a new trade
export const placeTrade = async (req, res) => {
  try {
    const { stock, type, quantity, price, orderType } = req.body;
    const user = req.user._id;

    if (!stock || !type || !quantity || !price) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const trade = await Trade.create({
      user,
      stock,
      type,
      quantity,
      price,
      orderType,
    });

    res.status(201).json(trade);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all trades for the user
export const getUserTrades = async (req, res) => {
  try {
    const trades = await Trade.find({ user: req.user._id }).populate("stock");
    res.json(trades);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel a trade
export const cancelTrade = async (req, res) => {
  try {
    const trade = await Trade.findById(req.params.id);

    if (!trade) return res.status(404).json({ message: "Trade not found" });
    if (trade.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    trade.status = "cancelled";
    await trade.save();

    res.json({ message: "Trade cancelled successfully", trade });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
