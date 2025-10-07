import { APP_ORIGIN, JWT_REFRESH_SECRET, JWT_SECRET } from "../constants/env";
import VerificationCodeType from "../constants/verificationCodeType";
import * as httpErrorCodes from "../constants/httpErrorCodes";
import SessionModel from "../Model/session.model";
import User from "../Model/userModel";
import VerificationModel from "../Model/verification.model";
import appAssert from "../utils/appAssert";
import {
  fiveMinutesAgo,
  ONDE_DAY_MS,
  oneHourFromNow,
  oneYearfromNow,
  thirtyDaysFromNow,
} from "../utils/dates";
import jwt from "jsonwebtoken";
import { Session } from "inspector/promises";
import {
  refreshTOkenSignOptions,
  RefreshTokenType,
  signToken,
  verifyToken,
} from "../utils/jwt";
import { sendMail } from "../utils/sendMail";
import {
  getPasswordResetTemplate,
  getVerifyEmailTemplate,
} from "../utils/emailTemplates";
import { hashValue } from "../utils/bcrypt";

type CreateAccountParams = {
  email: string;
  password: string;
  userAgent?: string;
};

export const createAccount = async (data: CreateAccountParams) => {
  //verify email is not already there in the db
  const isEmailExists = await User.exists({
    email: data.email,
  });

  appAssert(!isEmailExists, "Email already in use.", httpErrorCodes.CONFLICT);

  //if email does not exist create a new record
  const user = await User.create({
    email: data.email,
    password: data.password,
  });

  // create a verification code and send email
  const verficationCode = await VerificationModel.create({
    userId: user._id,
    type: VerificationCodeType.EMAIL_VERIFICATION,
    expiresAt: oneYearfromNow(),
  });

  // sedn verification email
  const url = `${APP_ORIGIN}/email/verify/${verficationCode._id}`;
  const { error } = await sendMail({
    to: data.email,
    ...getVerifyEmailTemplate(url),
  });
  if (error) console.error(error);
  // create a session
  const session = await SessionModel.create({
    userId: user._id,
    userAgent: data.userAgent,
  });

  // sign jwt token  and refresh token
  const sessionId = session._id as string;
  const refreshToken = signToken({ sessionId }, refreshTOkenSignOptions);

  const payload = { userId: user._id, sessionId };
  const accessToken = signToken(payload);

  // return user and tokens
  return { user: user.omitPassword(), accessToken, refreshToken };
};

type loginUserParams = {
  email: string;
  password: string;
  userAgent?: string;
};

export const loginUser = async (data: loginUserParams) => {
  // check if user exists with the email
  const user = await User.findOne({ email: data.email });
  appAssert(user, "Invalid email or password", httpErrorCodes.UNAUTHORIZED);

  // check if the password is correct
  const isPasswordValid = await user.comparePassword(data.password);
  appAssert(
    isPasswordValid,
    "Invalid email or password",
    httpErrorCodes.UNAUTHORIZED
  );

  // create a session
  const session = await SessionModel.create({
    userId: user._id,
    userAgent: data.userAgent,
  });
  // sign jwt token  and refresh token
  const refreshToken = signToken(
    { sessionId: session._id as string },
    refreshTOkenSignOptions
  );

  const accessToken = signToken({
    userId: user._id as string,
    sessionId: session._id as string,
  });

  return { accessToken, refreshToken };
};

export const refreshUserAccessToken = async (refreshToken: string) => {
  // verify the refresh token
  const { payload } = verifyToken<RefreshTokenType>(
    refreshToken,
    JWT_REFRESH_SECRET
  );

  appAssert(payload, "Invalid refresh Token", httpErrorCodes.UNAUTHORIZED);
  //find the session
  const session = await SessionModel.findById(payload.sessionId);
  const now = Date.now();
  appAssert(
    session && session.expiredAt.getTime() > now,
    "Session Expired",
    httpErrorCodes.UNAUTHORIZED
  );

  // extend session if needed redresh
  const sessionNeedsRefresh = session.expiredAt.getTime() - now <= ONDE_DAY_MS;

  if (sessionNeedsRefresh) {
    session.expiredAt = thirtyDaysFromNow();
    await session.save();
  }

  // create a new refresh token
  const newRefreshToken = sessionNeedsRefresh
    ? signToken({ sessionId: session._id as string }, refreshTOkenSignOptions)
    : "";

  //create a accesstoken
  const accessToken = signToken({
    userId: session.userId.toString(),
    sessionId: session._id as string,
  });

  return { newRefreshToken, accessToken };
};

export const verifyEmail = async (code: string) => {
  const validCode = await VerificationModel.findOne({
    _id: code,
    type: VerificationCodeType.EMAIL_VERIFICATION,
    expiresAt: { $gt: new Date() },
  });

  appAssert(
    validCode,
    "Invalid or expired verification code.",
    httpErrorCodes.NOT_FOUND
  );

  // update the user
  const updatedUser = await User.findByIdAndUpdate(
    validCode.userId,
    {
      verified: true,
    },
    { new: true }
  );

  appAssert(
    updatedUser,
    "failed to verify email.",
    httpErrorCodes.INTERNAL_SERVER_ERROR
  );

  await validCode.deleteOne();

  return {
    user: updatedUser.omitPassword(),
  };
};

export const sendPasswordResetEmail = async (email: string) => {
  try {
    // find the user in the db
    const user = await User.findOne({ email });
    appAssert(user, "User not found.", httpErrorCodes.NOT_FOUND);

    // check the rate-limit
    const fiveMinAgo = fiveMinutesAgo();
    const count = await VerificationModel.countDocuments({
      userId: user._id,
      type: VerificationCodeType.PASSWORD_RESET,
      createdAt: { $gt: fiveMinAgo },
    });

    appAssert(
      count <= 1,
      "Too many requests, please try again later.",
      httpErrorCodes.TOO_MANY_REQUESTS
    );

    // create a verification model
    const expiresAt = oneHourFromNow();

    const verificationCode = await VerificationModel.create({
      userId: user._id,
      type: VerificationCodeType.PASSWORD_RESET,
      expiresAt,
    });

    const url = `${APP_ORIGIN}/password/reset?code=${
      verificationCode._id
    }&exp=${expiresAt.getTime()}`;
    // send reset email

    const { data, error } = await sendMail({
      to: email,
      ...getPasswordResetTemplate(url),
    });

    appAssert(
      data?.id,
      `${error?.name} - ${error?.message}`,
      httpErrorCodes.INTERNAL_SERVER_ERROR
    );

    return {
      url,
      emailId: data.id,
    };
  } catch (error: any) {
    console.log("SendPasswordResetError:", error.message);
    return {};
  }
};
type ResetPasswordParams = {
  password: string;
  verificationCode: string;
};

export const resetPassword = async ({
  password,
  verificationCode,
}: ResetPasswordParams) => {
  const validCode = await VerificationModel.findOne({
    _id: verificationCode,
    type: VerificationCodeType.PASSWORD_RESET,
    expiresAt: { $gt: new Date() },
  });

  appAssert(validCode, "Invalid or expired code", httpErrorCodes.NOT_FOUND);

  const updatedUser = await User.findByIdAndUpdate(validCode.userId, {
    password: await hashValue(password),
  });

  appAssert(
    updatedUser,
    "Failed to reset password",
    httpErrorCodes.INTERNAL_SERVER_ERROR
  );

  await validCode.deleteOne();

  await SessionModel.deleteMany({ userId: validCode.userId });

  return { user: updatedUser.omitPassword() };
};
