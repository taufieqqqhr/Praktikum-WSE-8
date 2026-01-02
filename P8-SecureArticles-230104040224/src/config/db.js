import mongoose from "mongoose";
import env from "./env.js";
import logger from "../utils/logger.js";

const connectDB = async () => {
  try {
    await mongoose.connect(env.dbUri);
    logger.info("MongoDB connected");
  } catch (error) {
    logger.error(error, "MongoDB connection failed");
    process.exit(1);
  }
};

export default connectDB;
