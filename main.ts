import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The entry: one group chat name for the chat between the entrant
// and the make.fun judge AI. 34 characters, one line, no newline.
const GROUP_CHAT_NAME = "Small Talk With the Supreme Court";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

async function main(): Promise<void> {
  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(OUTPUT_FILE, GROUP_CHAT_NAME, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
