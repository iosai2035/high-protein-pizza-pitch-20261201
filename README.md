# Pitch the 1 kg High-Protein Pizza

[![make.fun · u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/iosai2035/high-protein-pizza-pitch-20261201/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/iosai2035/high-protein-pizza-pitch-20261201/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

A zero-dependency Node program that pitches a 1 kg high-protein pizza — and picks its best pitch the way the judge does.

The program holds 18 original candidate pitches, scores each one 0–5 on the judge's five criteria (subject, concrete protein, craving, practicality, tightness — weighted 5/4/3/2/1), and writes the winner to `entry.txt`. Ties go to the first highest score, so the choice is fully deterministic.

The recipe every pitch is built on weighs exactly 1,000 g and carries about 150 g of protein: 300 g strong bread flour (36 g protein), 200 g Greek yogurt (20 g), 180 g low-fat mozzarella (40 g), 150 g chicken breast (46 g), 20 g parmesan (7 g), plus 150 g tomato sauce, peppers and mushrooms. Protein figures follow USDA-style values (bread flour ~12 g/100 g, Greek yogurt ~10 g/100 g, low-fat mozzarella ~22 g/100 g, chicken breast ~31 g/100 g). A no-yeast Greek-yogurt dough, a home oven at 220°C, twenty minutes — a real pizza that happens to be built like a training plan.

## Run it

```sh
node main.ts
```

It writes the winning pitch to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) and prints the score breakdown for every candidate to stdout. Deterministic: two runs produce byte-identical output.
