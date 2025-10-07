import { CookieOptions, Response } from "express";
import { fifteenMinsFromNow, thirtyDaysFromNow } from "./dates";
import { NODE_ENV } from "../constants/env";

const secure = NODE_ENV !== "development";

const cookieOptions: CookieOptions = {
  sameSite: "strict",
  httpOnly: true,
  secure,
};

export const getAccessTokenCookieOptions = (): CookieOptions => ({
  ...cookieOptions,
  expires: fifteenMinsFromNow(),
});

export const getRfreshTokenCookieOptions = (): CookieOptions => ({
  ...cookieOptions,
  expires: thirtyDaysFromNow(),
  path: "/api/auth/refresh-token",
});

type setAuthCookiesParam = {
  res: Response;
  accessToken: string;
  refreshToken: string;
};

export const setAuthCookies = ({
  res,
  accessToken,
  refreshToken,
}: setAuthCookiesParam) =>
  res
    .cookie("accessToken", accessToken, getAccessTokenCookieOptions())
    .cookie("refreshToken", refreshToken, getRfreshTokenCookieOptions());

export const clearCookies = (res: Response) =>
  res
    .clearCookie("accessToken")
    .clearCookie("refreshToken", { path: "/api/auth/refresh-token" });
