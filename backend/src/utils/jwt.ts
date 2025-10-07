import jwt, { SignOptions, VerifyOptions } from "jsonwebtoken";
import { JWT_REFRESH_SECRET, JWT_SECRET } from "../constants/env";
import { SessionDocument } from "../Model/session.model";
import { userDocument } from "../Model/userModel";

export interface RefreshTokenType {
  sessionId: string;
}

export interface AccessTokenType extends RefreshTokenType {
  userId: string;
}

type signOptionsAndSecret = SignOptions & {
  secret: string;
};

const defaults: SignOptions = { audience: "user" };

const accessTokenSignOptions: signOptionsAndSecret = {
  expiresIn: "15m",
  secret: JWT_SECRET,
};

export const refreshTOkenSignOptions: signOptionsAndSecret = {
  expiresIn: "30d",
  secret: JWT_REFRESH_SECRET,
};

export const signToken = (
  payload: RefreshTokenType | AccessTokenType,
  options?: signOptionsAndSecret
) => {
  const { secret, ...signopts } = options || accessTokenSignOptions;
  return jwt.sign(payload, secret, { ...defaults, ...signopts });
};

export const verifyToken = <T extends object = AccessTokenType>(
  token: string,
  secret: string = JWT_SECRET,
  options?: VerifyOptions
) => {
  try {
    const payload = jwt.verify(token, secret, {
      ...options,
      ...(defaults as VerifyOptions),
    }) as T;

    return { payload };
  } catch (error: any) {
    return {
      error: error.message,
    };
  }
};
