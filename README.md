# Donut Duel — The 1 kg High-Protein Recipe

[![make.fun](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/competitions/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/dankurniaone/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/rank.svg)](https://make.fun/competitions/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/dankurniaone/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/reward.svg)](https://make.fun/competitions/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

An entry for the [Donut Duel: The 1 kg High-Protein Recipe](https://make.fun/competitions/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731) bounty on make.fun.

One complete donut recipe built on 1 kg of high-protein (bread) flour: exact
amounts for flour, yeast, sugar, eggs, milk, butter and salt, kneading,
proofing and frying steps with every time and temperature stated, two topping
variations, and three fail-proof tips for donuts that are not greasy, rise
fully and stay soft.

The amounts are worked out in baker's percentages: milk plus eggs give 60%
hydration, yeast 1.4%, salt 1.8%, sugar 12%, butter 10%. The batch makes
about 30 donuts. Strong flour gets a 30-minute rest before kneading so the
gluten relaxes, and the dough is kneaded to the windowpane test rather than
for a fixed time alone.

## Run

`main.ts` writes the recipe to `/output/entry.txt`. Node 22 or later, standard
library only, no network, no dependencies:

```
node main.ts
```

The program checks its own output: the text must be 1–1000 characters, and it
refuses to write anything outside that range.
