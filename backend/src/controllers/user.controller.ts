import { NOT_FOUND, OK, UNAUTHORIZED } from "../constants/httpErrorCodes";
import User from "../Model/userModel";
import appAssert from "../utils/appAssert";
import asyncErrorHandler from "../utils/asyncErrorHandler";

export const getUserHandler = asyncErrorHandler(async function (
  req,
  res,
  next
) {
  appAssert(req.userId, "Invalid Token", UNAUTHORIZED);
  const user = await User.findById(req.userId);
  appAssert(user, "User not found", NOT_FOUND);

  return res.status(OK).json(user.omitPassword());
});
