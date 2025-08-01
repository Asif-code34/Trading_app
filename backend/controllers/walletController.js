import Wallet from "../models/Wallet.js";

// ✅ GET Wallet: /api/wallet
export const getWallet = async (req, res) => {
  try {
    const wallet = await Wallet.findOne({ user: req.user._id });

    if (!wallet) {
      return res.status(404).json({ message: "Wallet not found" });
    }

    res.status(200).json(wallet);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ ADD Funds: /api/wallet/add
export const addFundsToWallet = async (req, res) => {
  const { amount } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  try {
    let wallet = await Wallet.findOne({ user: req.user._id });

    if (!wallet) {
      // Create wallet if not found
      wallet = await Wallet.create({ user: req.user._id, balance: amount });
      return res
        .status(201)
        .json({ message: "Wallet created and funded", wallet });
    }

    if (wallet.isBlocked) {
      return res.status(403).json({ message: "Wallet is blocked" });
    }

    wallet.balance += amount;
    await wallet.save();

    res.status(200).json({ message: "Funds added successfully", wallet });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ DEDUCT Funds: /api/wallet/deduct
export const deductFundsFromWallet = async (req, res) => {
  const { amount } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  try {
    const wallet = await Wallet.findOne({ user: req.user._id });

    if (!wallet) {
      return res.status(404).json({ message: "Wallet not found" });
    }

    if (wallet.isBlocked) {
      return res.status(403).json({ message: "Wallet is blocked" });
    }

    if (wallet.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    wallet.balance -= amount;
    await wallet.save();

    res.status(200).json({ message: "Funds deducted successfully", wallet });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
