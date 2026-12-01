import mongoose from "mongoose";

export const connecttodb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/ai");
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};
