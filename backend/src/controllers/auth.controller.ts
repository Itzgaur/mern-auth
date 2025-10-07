import asyncErrorHandler from "../utils/asyncErrorHandler";
import * as ErrorCode from "../constants/httpErrorCodes";
import z from "zod";
import {
  createAccount,
  loginUser,
  refreshUserAccessToken,
  resetPassword,
  sendPasswordResetEmail,
  verifyEmail,
} from "../service/auth.service";
import {
  clearCookies,
  getAccessTokenCookieOptions,
  getRfreshTokenCookieOptions,
  setAuthCookies,
} from "../utils/cookies";
import {
  emailSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  verificationCodeSchema,
} from "./auth.schema";
import { verifyToken } from "../utils/jwt";
import { assert } from "console";
import SessionModel from "../Model/session.model";
import appAssert from "../utils/appAssert";

export const registerUser = asyncErrorHandler(async function (req, res, next) {
  console.log(`register user reuqest`);

  z.parse(registerSchema, {
    ...req.body,
  });

  const { user, accessToken, refreshToken } = await createAccount({
    ...req.body,
  });

  return setAuthCookies({ res, accessToken, refreshToken })
    .status(ErrorCode.CREATED)
    .json({ user });
});

export const loginhandler = asyncErrorHandler(async function (req, res, next) {
  console.log(`login user reuqest`);

  const request = z.parse(loginSchema, {
    ...req.body,
    userAgent: req.headers["user-agent"],
  });

  const { accessToken, refreshToken } = await loginUser(request);

  return setAuthCookies({ res, accessToken, refreshToken })
    .status(ErrorCode.OK)
    .json({ message: "user logged in successfully" });
});

export const logouthandler = asyncErrorHandler(async function (req, res) {
  console.log("logout user");
  const accessToken = req.cookies.accessToken;

  const { payload } = verifyToken(accessToken);
  if (payload) {
    await SessionModel.findByIdAndDelete(payload.sessionId);
  }

  return clearCookies(res).status(ErrorCode.OK).json({
    message: "Logged out Successfully.",
  });
});

export const refreshTokenHandler = asyncErrorHandler(async function (req, res) {
  console.log("refresh token");
  const refreshToken = req.cookies.refreshToken;

  appAssert(refreshToken, "Invalid refresh Token", ErrorCode.UNAUTHORIZED);

  const { newRefreshToken, accessToken } = await refreshUserAccessToken(
    refreshToken
  );

  if (newRefreshToken) {
    res.cookie("refreshToken", newRefreshToken, getRfreshTokenCookieOptions());
  }

  res
    .status(ErrorCode.OK)
    .cookie("accessToken", accessToken, getAccessTokenCookieOptions())
    .json({
      message: "Access token is refreshed.",
    });
});

export const verifyEmailHandler = asyncErrorHandler(async function (
  req,
  res,
  next
) {
  const verficationCode = verificationCodeSchema.parse(req.params.code);

  const { user } = await verifyEmail(verficationCode);

  res.status(ErrorCode.OK).json({
    message: "email verified successfully.",
  });
});

export const sendPasswordResetEmailHandler = asyncErrorHandler(async function (
  req,
  res,
  next
) {
  const email = emailSchema.parse(req.body.email);

  await sendPasswordResetEmail(email);

  res.status(ErrorCode.OK).json({ message: "Password reset email sent" });
});

export const resetPasswordHandler = asyncErrorHandler(async function (
  req,
  res,
  next
) {
  const request = resetPasswordSchema.parse(req.body);

  await resetPassword(request);

  return clearCookies(res)
    .status(ErrorCode.OK)
    .json({ message: "Password was reset successfully" });
});
