import app from "./app.js";
import { env } from "./config/env.js";
import { ensureStorageDirectory } from "./utils/fileStorage.js";

async function startServer() {
  await ensureStorageDirectory();

  app.listen(env.port, () => {
    console.log(`ClinicAI Assistant API running on port ${env.port}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server.");
  console.error(error);
  process.exit(1);
});
