import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userSchema from "./model/user.schema.js";

const port = process.env.PORT || 3001;
const app = express();

app.use(express.json());

app.use(cors({
  origin: "http://localhost:5174",
  credentials: true
}));
mongoose.connect("mongodb://127.0.0.1:27017/mydatabase")
  .then(() => console.log("Database is connected"))
  .catch((err) => console.error("Connection failed:", err));

app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const isExist = await userSchema.findOne({ email });
    if (isExist) {
      return res.json({ success: false, message: "User already exists" });
    }
    const user = await userSchema.create({ name, email, password });
    return res.json({ success: true, message: "Registered successfully", user });
  } catch (error) {
    return res.json({ success: false, message: "Server error" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userSchema.findOne({ email, password });
    if (!user) {
      return res.json({ success: false, message: "Invalid credentials" });
    }
    return res.json({ success: true, message: "Login successful", user });
  } catch (error) {
    return res.json({ success: false, message: "Server error" });
  }
});

app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));
