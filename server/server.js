import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDb from "./config/mongodb.js";
import authRouter from "./routes/auth.route.js";

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

// Routes
app.get("/", (req, res) => res.send("API is working now ✅"));
app.use("/api/auth", authRouter);

// Start server
const startServer = async () => {
  try {
    await connectDb();
    app.listen(port, () =>
      console.log(` Server running on http://localhost:${port}`)
    );
  } catch (error) {
    console.error(" Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
