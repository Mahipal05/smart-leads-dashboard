import { connectDatabase } from "./config/db";
import { env } from "./config/env";
import { app } from "./app";

const startServer = async () => {
  await connectDatabase();

  app.listen(env.PORT, () => {
    console.log(`Backend server running on http://localhost:${env.PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start backend server", error);
  process.exit(1);
});
