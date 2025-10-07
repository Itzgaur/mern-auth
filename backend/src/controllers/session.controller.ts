import z from "zod";
import { NOT_FOUND, OK, UNAUTHORIZED } from "../constants/httpErrorCodes";
import SessionModel from "../Model/session.model";
import appAssert from "../utils/appAssert";
import asyncErrorHandler from "../utils/asyncErrorHandler";

export const getSessionsHandler = asyncErrorHandler(async function (
  req,
  res,
  next
) {
  appAssert(req.userId && req.sessionId, "Invalid Token", UNAUTHORIZED);
  const sessions = await SessionModel.find(
    {
      userId: req.userId,
      expiredAt: { $gt: Date.now() },
    },
    {
      _id: 1,
      userAgent: 1,
      createdAt: 1,
    },
    {
      sort: { createdAt: -1 },
    }
  );

  return res.status(OK).json(
    sessions.map((session) => ({
      ...session.toObject(),
      ...(session.id === String(req.sessionId) && { isCurrent: true }),
    }))
  );
});

export const deleteSessionHandler = asyncErrorHandler(async function (
  req,
  res,
  next
) {
  appAssert(req.userId && req.sessionId, "Invalid Token", UNAUTHORIZED);
  const sessionId = z.string().parse(req.params.id);
  const deleted = await SessionModel.findOneAndDelete({
    _id: sessionId,
    userId: req.userId,
  });

  appAssert(deleted, "Session not found", NOT_FOUND);
  return res.status(OK).json({ message: "Session removed" });
});
