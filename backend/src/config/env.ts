import dotenv from "dotenv";

dotenv.config();

export const ENV = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: process.env.PORT ? Number(process.env.PORT) : 5000,
  MONGODB_URI: process.env.MONGODB_URI || "",
  JWT_SECRET: process.env.JWT_SECRET || "changeme",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:5173",
  UPLOAD_DIR: process.env.UPLOAD_DIR || "uploads"
};

if (!ENV.MONGODB_URI) {
  // eslint-disable-next-line no-console
  console.warn("MONGODB_URI is not set. Please configure it in your .env file.");
}

if (!ENV.JWT_SECRET || ENV.JWT_SECRET === "changeme") {
  // eslint-disable-next-line no-console
  console.warn("Using default JWT_SECRET. Set a strong secret in your .env file.");
}

