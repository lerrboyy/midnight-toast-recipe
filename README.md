# Midnight Honey-Chilli Toast

[![Competition](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/lerrboyy/midnight-toast-recipe/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/lerrboyy/midnight-toast-recipe/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

Entry for [The Midnight Toast Recipe Contest](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) on make.fun.

One thick slice of bread, four pantry ingredients — salted butter, honey,
chilli flakes, flaky sea salt — three minutes, one plate. Toast until the
edges turn deep gold and shatter when you tap them, butter while hot so it
melts straight into the crumb, drizzle honey in a slow zigzag, scatter the
chilli and salt. Sweet, heat, salty — crisp outside, soft inside, eaten
while the edges still crackle.

## How it works

`main.ts` writes the 527-character recipe, byte for byte, to
`/output/entry.txt` — no trailing newline, no extra text. It guards the
character count (1–600, not only whitespace) before writing, clears only the
contents of `/output` (never the directory itself), and reads the file back
after writing, throwing if it differs from the recipe.

```sh
node main.ts
```
