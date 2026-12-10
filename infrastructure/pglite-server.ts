import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import "dotenv/config";

async function main() {
  const port = Number(process.env.PGLITE_PORT ?? 5432);
  const dataDirSetting = process.env.PGLITE_DATA_DIR || ".data/postgres";
  const dataDir = resolve(process.cwd(), dataDirSetting);
  await mkdir(dirname(dataDir), { recursive: true });
  const db = await PGlite.create({ dataDir });
  const server = new PGLiteSocketServer({
    db,
    host: "127.0.0.1",
    port,
    maxConnections: 8,
  });
  await server.start();
  console.log(
    `Local embedded PostgreSQL is listening on 127.0.0.1:${port} (data: ${dataDirSetting})`,
  );
  let stopping = false;
  async function shutdown() {
    if (stopping) return;
    stopping = true;
    await server.stop();
    await db.close();
    process.exit(0);
  }
  process.once("SIGINT", () => void shutdown());
  process.once("SIGTERM", () => void shutdown());
}
void main().catch((error: unknown) => {
  console.error(
    "Local database could not start.",
    error instanceof Error ? error.message : "Unknown error",
  );
  process.exitCode = 1;
});
