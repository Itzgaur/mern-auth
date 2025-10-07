import express from "express";
import * as authController from "../controllers/auth.controller";

const authRoutes = express.Router();

authRoutes.post("/register", authController.registerUser);
authRoutes.post("/login", authController.loginhandler);
authRoutes.get("/logout", authController.logouthandler);
authRoutes.get("/refresh-token", authController.refreshTokenHandler);
authRoutes.get("/email/verify/:code", authController.verifyEmailHandler);
authRoutes.post(
  "/password/forgot",
  authController.sendPasswordResetEmailHandler
);
authRoutes.post("/password/reset", authController.resetPasswordHandler);

export default authRoutes;
