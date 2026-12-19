// Two Hours Late, One Perfect Excuse
//
// Gate: /output/entry.txt, UTF-8, 1-180 chars. Brief: under 25 words.
// Judge order: (1) clearly a text to the boss after waking 2 hours late,
// (2) funniest, (3) relatable panic, (4) original (not a stock alarm line),
// (5) believable as a flustered real message.
//
// Drafts considered (>=15), scored against that order:
//  1. Five alarms, negotiated a peace treaty with all of them.
//     -> funny, but alarm trope is the most saturated line in the field.
//  2. My body filed for PTO without telling me; dressed and leaving.
//     -> neat workplace metaphor, slightly generic, no visual panic.
//  3. Woke up wearing yesterday's confidence and none of today's pants.
//     -> vivid, but pants joke edges toward trying too hard for a boss.
//  4. Brushed my teeth in my sleep, so technically half-ready.
//     -> relatable half-ready idea, weaker punchline.
//  5. Dreamed I already apologized; brain marked it sent.
//     -> dream-apology is a known saturated trope here.
//  6. Snoozed through a small earthquake of alarms; dignity pending.
//     -> snooze + alarm, both stock; dignity line is the only fresh bit.
//  7. Apologized to my pillow before you; shows where priorities were.
//     -> charming, but softer laugh, no forward motion detail.
//  8. Calendar sent three reminders; treated them like fan mail.
//     -> original-ish, but reminders imply awake-and-ignoring, less panic.
//  9. One shoe, wet hair, shame at reply-all levels; leaving now.
//     -> strong: visual panic + workplace-specific shame. Finalist.
// 10. Smartwatch congratulated me on "excellent sleep": betrayal with data.
//     -> freshest detail; sleep-score betrayal is modern and relatable.
// 11. Even my houseplants look disappointed, and they survive on neglect.
//     -> good standalone joke, drifts away from boss/urgency.
// 12. Put toothpaste on my phone, checked my toothbrush for messages.
//     -> slapstick visual, but reads crafted rather than really sent.
// 13. Bed promoted to middle management; kept me in an unscheduled meeting.
//     -> clever metaphor, a touch long and abstract.
// 14. Shirt inside-out and my excuses are too.
//     -> backwards-shirt territory already used by a visible competitor.
// 15. Owe you two hours, one apology, and coffee strong enough for overtime.
//     -> accountable and likeable, but accounting joke is mild.
// 16. Brain took the morning off and left my body as the intern.
//     -> intern joke lands, scenario urgency is thinner.
// 17. Speed-ran getting ready and lost to a locked door I was holding.
//     -> confusing on first read; pairwise judging punishes confusion.
// 18. Bill my subconscious; it approved extra sleep without a meeting.
//     -> meeting-approval joke is decent, less concrete than finalist.
// 19. Apologized to mirror, shower, and now you: progress.
//     -> list joke, gentle rather than funny.
// 20. Sleep app gave me a trophy; returning it and the morning.
//     -> same family as 10, but trophy-return is less sharp than data.
//
// Winner: merge finalists 10 + 9's best beat. Explicit scenario in the
// first sentence (sorry boss / just woke up / two hours late), then a
// specific modern betrayal (smartwatch sleep score, "betrayal with data"),
// then a flustered physical detail proving panic (one shoe on) and motion
// (leaving now). 22 words / 138 chars, inside both caps, no alarm/snooze/
// dream/cat stock lines, and it sounds like a text actually sent at speed.

const ENTRY =
  'Sorry boss, just woke up two hours late. My smartwatch congratulated me on "excellent sleep"—betrayal with data. One shoe on, leaving now.';

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Self-check the gate before writing: 1-180 chars, under 25 words, non-blank.
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry length ${ENTRY.length} outside 1..180`);
}
if (words >= 25) {
  throw new Error(`entry has ${words} words, must stay under 25`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars, ${words} words)`);
