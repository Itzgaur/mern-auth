import mongoose from "mongoose";
import {
  MONGO_URI,
  MONGODB_PASSWORD,
} from "../constants/env";

export const connectDb = async () => {
  let uri = MONGO_URI;
  let password = MONGODB_PASSWORD;

  uri = uri.replace("<db_password>", password);

  try {
    await mongoose.connect(uri);
    console.log("Database connected");
  } catch (error) {
    console.log("Error connecting to database");
    console.log(error);
    process.exit(1);
  }
};
