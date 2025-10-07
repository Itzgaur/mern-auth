import assert from "node:assert";
import httpErrorCodes from "../constants/httpErrorCodes";
import AppError from "./AppError";
import appErrorCode from "../constants/appErrorCode";

type appAssertType = (
  condition: any,
  message: string,
  httpStatusCode: httpErrorCodes,
  appErrorCode?: appErrorCode
) => asserts condition;

const appAssert: appAssertType = (
  condition,
  message,
  httpStatusCode,
  appErrorCode
) => assert(condition, new AppError(httpStatusCode, message, appErrorCode));

export default appAssert;
