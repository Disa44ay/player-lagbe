//db.js
import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        // Connect to the MongoDB database without deprecated options
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("DB connected successfully");
    } catch (error) {
        console.error("DB connection failed:", error);
    }
};
