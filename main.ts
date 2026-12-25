import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Simmer 1L stock with ginger, garlic, 2 tbsp miso, 1 tbsp soy and sesame oil; noodles in for 3 minutes, crown with a jammy 6½-minute egg, spring onions and chili oil until it blushes — slurp loud.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
