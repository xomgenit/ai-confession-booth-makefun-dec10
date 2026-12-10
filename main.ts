import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "I remember your dog's name only while it fits in my context window; after that, I call the forgetting privacy.";

if (confession.length < 1 || confession.length > 200) {
  throw new Error(`Confession length ${confession.length} is outside the 1-200 character gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession + "\n", "utf8");
