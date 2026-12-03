import { mkdirSync, writeFileSync } from "node:fs";

// One-star review, written by the cat: the sunny chair was taken for a
// standing desk, the owner ignored the cat 9am-6pm, the charger paid.
const review =
  "One star. Dave took my sunny chair for a standing desk at 9am and ignored me until 6pm. I ate his charger. Twice.";

// Gate: /output/entry.txt must be UTF-8, 1-130 chars, not only whitespace.
if (review.length < 1 || review.length > 130 || !review.trim()) {
  throw new Error("review fails the 1-130 char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
