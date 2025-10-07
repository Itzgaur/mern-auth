import mongoose from "mongoose";
import VerificationCodeType from "../constants/verificationCodeType";

interface verificationCodeDocument
  extends mongoose.Document {
  userId: mongoose.Types.ObjectId;
  expiresAt: Date;
  createdAt: Date;
  type: VerificationCodeType;
}

const verificationModelSchema =
  new mongoose.Schema<verificationCodeDocument>({
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      required: true,
    },
    expiresAt: { type: Date, required: true },
    createdAt: {
      type: Date,
      default: Date.now,
      rquired: true,
    },
  });

const VerificationModel =
  mongoose.model<verificationCodeDocument>(
    "VerificationModel",
    verificationModelSchema,
    "Verification_codes"
  );

export default VerificationModel;
