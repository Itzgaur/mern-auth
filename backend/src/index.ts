import "dotenv/config";
import app from "./app";
import { connectDb } from "./config/dbConnect";
import { PORT } from "./constants/env";

app.listen(PORT, () => {
  console.log("server is running on port " + PORT);
  connectDb();
});
