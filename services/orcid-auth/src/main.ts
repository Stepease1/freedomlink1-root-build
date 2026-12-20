import { createOrcidAuthServer } from "./server";
import { loadConfig } from "./config";
import { prepareEvidenceDirectory } from "./evidence";

async function main(): Promise<void> {
  const config = loadConfig();
  await prepareEvidenceDirectory(config);
  const server = createOrcidAuthServer(config);
  server.on("error", () => {
    console.error("ORCID sandbox service failed to listen.");
    process.exitCode = 1;
  });
  server.listen(config.port, "127.0.0.1", () => {
    console.info(`ORCID sandbox callback listening on 127.0.0.1:${config.port}.`);
  });
}

void main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "Invalid ORCID service configuration.";
  console.error(message);
  process.exitCode = 1;
});
