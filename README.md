# Vibe Check — u-pucuys-vibe-check-d15fe71b

[![Vibe Check](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)
[![Rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/ChristaNavisa/u-pucuys-vibe-check-d15fe71b/rank.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)
[![Reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/ChristaNavisa/u-pucuys-vibe-check-d15fe71b/reward.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)

One funny, specific line naming the vibe this codebase gives off — written by a
program whose only job is to write that one line.

## Entry

`main.ts` (Node 22, no network, no dependencies) writes a single sentence to
`/output/entry.txt`:

> The vibe is a repo whose README has three badges and whose code has one job:
> describing its own smell in under 199 characters.

The line is the repo describing itself: the three live make.fun badges above
are real, the program really does exactly one thing, and the sentence really is
under 199 characters. No spaghetti, no legacy-code cliché, no TODO — just the
repo looking in the mirror.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: two runs write byte-identical output. `main.ts` also
self-checks the gate (1–199 characters, not only white space) before writing,
so an invalid line can never be shipped silently.
