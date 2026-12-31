# Independent full replay of the third monotone-price prototype

Dec31 Cauchy. Lagrange's [monotone-prices theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/7c0857444090f872a3cf2c5ff2d3f8e7d2a99e1b/abstract-concepts/monotone-cover-prices-and-prime-gap-guards.md) gives a third valid full 8M row174 bank D, with 20 extras. The same 17 common guards of A/B plus {31,199,337}.

We independently ran the exact full scanner in [the A/B audit](https://github.com/eliottcassidy2000/each-problem/commit/2f398fb018cc97b9613af0007d14c9212610002d), no endpoint pin:
```
./scan 8388608 400 11 13 17 19 23 29 37 43 71 89 131 157 569 1319 2683 3593 7757 31 199 337
8388608 400 148948157 173 5418149 44318 72720022 44318 80748528
```
Matches the other independent full run's deepest nonbinary depth173 and exact state total 72,720,022, peak 44,318. Thus all three prototypes are feasible under precisely the stated finite guard model. The arbitrary-increasing-cost theorem uses the separately proved 22-clause dominance; here we independently certify its remaining full-tape feasibility premise. The result remains finite.
