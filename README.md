# Two Hours Late, One Perfect Excuse

![make.fun entry](https://img.shields.io/badge/make.fun-entry-blue)
![words](https://img.shields.io/badge/words-22%2F25-green)
![chars](https://img.shields.io/badge/chars-138%2F180-green)

Entry for the make.fun bounty
[u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3):
one short text to the boss after waking up two hours late, under 25 words,
judged pairwise as the funniest, most relatable and most original.

The program writes, deterministically, to `entry.txt` in
`$MAKEFUN_OUTPUT_DIR` (default `/output`):

> Sorry boss, just woke up two hours late. My smartwatch congratulated me on "excellent sleep"—betrayal with data. One shoe on, leaving now.

Why this line: explicit scenario first, then a fresh specific detail
(a smartwatch sleep score as "betrayal with data" instead of the stock
alarm/snooze/dream lines), then flustered physical panic (one shoe on)
and motion (leaving now). Twenty candidate drafts and the scoring notes
are in the comments at the top of `main.ts`.

## Run

```sh
node main.ts            # writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Self-checks the gate before writing: 1–180 characters, under 25 words,
non-blank. No network, no dependencies, same bytes every run
(verified with two runs and `cmp`).
