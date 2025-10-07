import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes";
import { globalErrorHandler } from "./middleware/globalErrorHandler";
import { OK } from "./constants/httpErrorCodes";
import { authenticate } from "./middleware/authenticate";
import userRoutes from "./routes/user.routes";
import sessionRoutes from "./routes/session.routes";
import cors from "cors";
import { APP_ORIGIN } from "./constants/env";

const app = express();

app.use(
  cors({
    origin: APP_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
// health check
app.get("/", (req, res) => {
  res.status(OK).send("its working fine");
});

app.use("/api/auth", authRoutes);

// protected Routes
app.use("/api/user", authenticate, userRoutes);
app.use("/api/sessions", authenticate, sessionRoutes);

app.use(globalErrorHandler);

export default app;
