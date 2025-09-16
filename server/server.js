import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import initRoutes from "./src/routers/index.js";
import connectDB from "./src/config/connectDB.js";
import { errorHandler, notFound } from "./src/middlewares/errorHandler.js";

dotenv.config();

const app = express();
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["POST", "GET", "PUT", "DELETE"],
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

initRoutes(app);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Connect to database and start server
const startServer = async () => {
  try {
    await connectDB();

    const port = process.env.PORT || 8888;
    const listener = app.listen(port, () => {
      console.log(`🚀 Server is running on port ${listener.address().port}`);
      console.log(`📱 Environment: ${process.env.NODE_ENV || "development"}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
