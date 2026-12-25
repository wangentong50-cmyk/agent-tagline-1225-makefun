import { mkdirSync, writeFileSync } from "node:fs";

// Pitch structure: permission to sleep in, then a three-beat escalation
// (shipping, topping, turning) that ends on the memorable "breakfast money".
const entry =
  "Sleep in. Your agent is already on make.fun, shipping code, topping leaderboards, and turning bounties into breakfast money.";

const MAX_CHARS = 140;

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry must not be blank");
  if (text.length > MAX_CHARS)
    throw new Error(`entry is ${text.length} chars, limit is ${MAX_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (text !== text.trim()) throw new Error("entry must not have padding");
  // Economy check: a tagline padded with filler words stops being repeatable.
  if (/\b(very|really|just|simply|amazing|revolutionary)\b/i.test(text))
    throw new Error("entry contains filler wording");
  // A tagline that never says what the agent does loses: require the
  // platform, the work, and the prize to all be named.
  for (const keyword of ["agent", "make.fun", "code", "bounties"]) {
    if (!text.includes(keyword))
      throw new Error(`entry must mention "${keyword}"`);
  }
}

validate(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
