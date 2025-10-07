import { RequestHandler } from "express";
import appAssert from "../utils/appAssert";
import { UNAUTHORIZED } from "../constants/httpErrorCodes";
import { AccessTokenType, verifyToken } from "../utils/jwt";
import appErrorCode from "../constants/appErrorCode";
import mongoose from "mongoose";

export const authenticate: RequestHandler = (req, res, next) => {
  const accessToken = req.cookies.accessToken as string | undefined;

  appAssert(
    accessToken,
    "Invalid token",
    UNAUTHORIZED,
    appErrorCode.InvalidAccessToken
  );

  const { error, payload } = verifyToken(accessToken);

  appAssert(
    payload,
    error === "jwt expired" ? "Token expired" : "Invalid token",
    UNAUTHORIZED,
    appErrorCode.InvalidAccessToken
  );

  req.userId = new mongoose.Types.ObjectId(payload.userId);
  req.sessionId = new mongoose.Types.ObjectId(payload.sessionId);
  next();
};
