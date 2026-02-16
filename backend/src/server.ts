import app from "./app";
import { ENV } from "./config/env";
import { connectDB } from "./config/db";

const start = async () => {
  await connectDB();

  app.listen(ENV.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Backend server listening on http://localhost:${ENV.PORT}`);
  });
};

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Failed to start server", err);
  process.exit(1);
});

