// server.js
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import walletRoutes from "./routes/walletRoutes.js";
import tradeRoutes from "./routes/tradeRoutes.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
app.use(cookieParser());

//routes
app.use("/api/auth", authRoutes);
app.use("/api/wallet", walletRoutes);

app.use("/api/trades", tradeRoutes);

// Connect to MongoDB
connectDB();

// Basic Route (Health Check)
app.get("/", (req, res) => {
  res.send("Dabba Trading App Backend is Running 🚀");
});

//Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(
    `✅ Server running in ${process.env.NODE_ENV} mode on port ${PORT}`
  )
);
