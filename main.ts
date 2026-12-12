// Your Dog's One-Line Yelp Review of Living With You
// Writes exactly one plain-text line to /output/entry.txt.
const { mkdirSync, writeFileSync } = require("node:fs");

const line =
  "★★☆☆☆ Food arrives late and he eats the good stuff in front of me, but the couch spot is warm and he cries into my fur like I'm the manager — will return daily.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
