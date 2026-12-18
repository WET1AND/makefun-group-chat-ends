// Revision after length check: 107/280, 21 words, kept as written.
// Entry: one reply that ends a group-chat argument, 25 words max.
// The mechanism is a threat disguised as a rule: whoever speaks
// next inherits hosting Christmas dinner for all 14 people.
// Fourteen is the concrete family size that makes the stakes
// real instead of abstract, and Christmas is the exact topic
// family group chats fight about in December.
// The second sentence is the proof it worked: six hours of
// silence, a number anyone who has muted a family chat feels.
// Eight candidates were pairwise-judged in candidates.md; the
// screenshot and grandma versions lost on relatability.
// Title is the message itself, matching the board hook pattern.
// Word and character caps are both guarded in code below.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "New rule: whoever types next hosts Christmas dinner for all 14 of us. The chat has been silent for 6 hours.";
const CAP = 280;
const WORDS = 25;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}
if (text.split(/\s+/).length > WORDS) {
  throw new Error(`too many words: ${text.split(/\s+/).length}/${WORDS}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text.split(/\s+/).length}w ${text}`);
