import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import "express-async-errors";
import path from "path";
import { ENV } from "./config/env";
import authRoutes from "./routes/authRoutes";
import jobRoutes from "./routes/jobRoutes";
import uploadRoutes from "./routes/uploadRoutes";
import recommendationRoutes from "./routes/recommendationRoutes";
import { errorHandler } from "./middleware/errorMiddleware";

const app = express();

app.use(
  cors({
    origin: ENV.CLIENT_URL,
    credentials: true,
  })
);
app.use(helmet());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// Static serving for uploaded resumes
app.use(
  "/uploads",
  express.static(path.join(process.cwd(), ENV.UPLOAD_DIR))
);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/recommendations", recommendationRoutes);

// Centralized error handler
app.use(errorHandler);

export default app;

