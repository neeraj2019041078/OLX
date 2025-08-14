import dotenv from "dotenv";
dotenv.config();  // MUST be at the very top

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

// Routes
import authRoutes from "./routes/authRoutes.js";
import adRoutes from "./routes/adRoutes.js";
import cloudinary from "./utils/cloudinary.js";
import userRoutes from "./routes/userRoutes.js";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Test route
app.get("/", (req, res) => {
  res.send("Hello from server");
});

// Routes
app.use("/olx", authRoutes);
app.use("/olx/ads", adRoutes);
app.use("/user", userRoutes);

const PORT = process.env.PORT || 8000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err.message);
  });
