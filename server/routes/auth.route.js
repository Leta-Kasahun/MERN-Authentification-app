import express from "express";
import { login, logout, register, sendVerifyOTP, verifyEmail } from "../controller/auth.controller.js"; 
import userAuth from "../midleware/userAuth.js";
const authRouter = express.Router();

// Auth routes
authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.post("/send-verify-otp", userAuth,sendVerifyOTP);
authRouter.post("/verify-account", userAuth,verifyEmail);
export default authRouter;
