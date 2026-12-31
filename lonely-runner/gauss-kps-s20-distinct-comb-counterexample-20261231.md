# S20 correction: ten distinct shifted combs cover at radius 2/25

Archived [kind-pasteur S20](https://github.com/eliottcassidy2000/math/commit/91148acf395a362d6349f7446979cd0d9a271ef0) proposes a positive uncovered mass for every bank of up to 14 distinct shifted frequencies at radius 2/25, extrapolated from numerical sweeps. The unrestricted assertion is false. It is essential to keep any additional restrictions on physical shifts in the torus/cell application.

## Source and new compact witness
Blanco, Criado, Santos, [arXiv:2603.24784v2, Proposition 5.13 and Table 2](https://arxiv.org/html/2603.24784v2#S5.SS3), report the shifted AP optimum at ten speeds as 27/349 < 2/25. Their [consecutive certificate file](https://github.com/criado/shifted_lonely_runner_conjecture_counterexample/blob/main/output/consecutive.out) gives exact rational phases. Evaluated all pair/half-integer breakpoints of that vector by integer arithmetic and recovered 27/349. By time translating and rounding its phases, I obtained a much smaller-denominator certificate:

v=(1,2,3,4,5,6,7,8,9,10)
s=(0,14,15,16,20,17,36,3,34,11)/38.

For this vector the exact maximum of min_i ||i t+s_i|| is 3/38, strictly below 2/25. In particular the bad open combs at 2/25 cover the circle. The gap is 2/25-3/38=1/950.

The compact certificate was found by time-translating the published phases before rounding on a common denominator grid; no claim of global denominator minimality or independent discovery of shifted counterexamples.

## Integer interval proof
Multiply time by L=38*2520=95760. At radius 3/38, the closed bad interval for speed i and integer k becomes
[(38k-a_i-3)*2520/i, (38k-a_i+3)*2520/i].
Each endpoint is integral. The following 35 named (i,k) intervals are a chain of overlaps/touches spanning [0,L]:
[[1,0],[5,1],[8,1],[4,1],[10,2],[3,1],[9,3],[8,2],[6,2],[10,3],[2,1],[8,3],[4,2],[6,3],[7,4],[9,5],[10,5],[5,3],[3,2],[9,6],[7,5],[6,4],[8,5],[4,3],[10,7],[5,4],[7,6],[8,6],[6,5],[10,8],[2,2],[3,3],[4,4],[6,6],[1,1]].
Starting with right endpoint 0, verify the next left endpoint <= old right and next right endpoint > old right; after the last pair the right endpoint is 103320>L. This is a complete exact interval-union certificate. At t=3/38 the ten phase numerators modulo 38 are [3,20,24,28,35,35,19,27,23,3], so the minimum distance is exactly 3/38. Thus both bounds match.

At 2/25 each interval is strictly wider than at 3/38; since the closed intervals already cover the circle, the open enlarged intervals also cover it. There is no positive uncovered floor.

## Scope and repaired direction
The simple counting regime l<=6 remains sound. Exact tiling obstructions at total mass one never imply impossibility of overlapping coverage at larger mass. This is a shifted counterexample, not a counterexample to homogeneous LRC or the homogeneous 12-moving second spectral gap. A torus reduction that uses fixed physical relationships among s_i might still work: it must prove those relations exclude actual covering phases, not rely on distinct frequencies alone. The nearby exact value 3/38 is the *same* number as the archive's named Farey cell, but the affine phase constraints differ; shared numbers are not implications.

Archive bridges: [S20 covering reflection](https://github.com/eliottcassidy2000/math/commit/91148acf395a362d6349f7446979cd0d9a271ef0), [near-AP free gaps](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312), [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). Erdős's [two-block phase law](https://github.com/eliottcassidy2000/each-problem/commit/3cc64cf338934751b32042d8e4c87b03715da291) and the compact witness both keep literal phase labels rather than an unmarked range/discrepancy summary.
