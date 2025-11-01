import mongoose from "mongoose";

export async function connectDB() {
  // Check if mongoose is already connected
  if (mongoose.connections[0].readyState) {
    console.log("Using existing MongoDB connection");
    return;
  }

  try {
    console.log("Connecting to MongoDB...");
    console.log("MongoDB URI:", process.env.MONGODB_URI ? "URI exists" : "URI missing");
    
    await mongoose.connect(process.env.MONGODB_URI);
    
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw new Error(`MongoDB connection failed: ${error.message}`);
  }
}