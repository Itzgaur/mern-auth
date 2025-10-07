import express from "express";
import { getUserHandler } from "../controllers/user.controller";

const userRoutes = express.Router();

userRoutes.get("/", getUserHandler);

export default userRoutes;
