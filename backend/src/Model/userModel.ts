import mongoose from "mongoose";
import { compareValue, hashValue } from "../utils/bcrypt";

export interface userDocument extends mongoose.Document {
  email: string;
  password: string;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
  comparePassword: (val: string) => Promise<boolean>;
  omitPassword: () => Omit<userDocument, "password">;
}

const userSchema = new mongoose.Schema<userDocument>(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    verified: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// hash the password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  this.password = await hashValue(this.password);
  return next();
});

// compare the password
userSchema.methods.comparePassword = async function (val: string) {
  return compareValue(val, this.password);
};

userSchema.methods.omitPassword = function () {
  const user = this.toObject();
  delete user.password;
  return user;
};
// Create User model
const User = mongoose.model<userDocument>("User", userSchema);
export default User;
