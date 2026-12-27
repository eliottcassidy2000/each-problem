# The seven-exterior separation falls to 601,146 H using all actual core runs

In the six-small/seven-exterior stratum of the [direct physical pair proof](https://github.com/eliottcassidy2000/each-problem/commit/ad0404ef7173fe11f6e829aa534e50f63d82df77), suppose the six distinct small speeds are in [1,12], with largest H, and the seven exterior speeds are all >601146 H. Then M>1/14. Only the large-denominator branch is changed; the cited wide and small-denominator bounds and the finite Bernoulli pair floor are inherited. The intermediate separation range and unrestricted LRC remain open.

## Retain the full positive part

Write g=gcd(small speeds), h=H/g, R=u/g for the chosen lower exterior speed u, and v/u≤2. Let L_i be the lengths of *all actual core-good intervals* in one period of the normalized core. In each physical copy of a run trim 1/u at both ends, leaving at least R L_i−3 integer centers. Split into complete q-blocks and discard the residual once, so at least (R L_i−q−3)_+ centers belong to complete blocks. The cited argument for q≥29 gives at least q/28 valid centers per block. Each supplies a simultaneous bad subinterval of length 1/(14v), disjoint from all other such subintervals. There are g copies of each run. Thus in this regime the physical pair-overlap is at least
```
(1/(784 R)) Σ_i (R L_i − Q − 3)_+.
```
The use of v≤2u gives the factor 784. The necessary overlap ceiling is U/R_min with U=ceil(6(6h−15)/7); to compare use the direct inequality Σ_i(R L_i−Q−3)_+ / R, which is nondecreasing in R. If R_min≥R0 and Σ_i(R0 L_i−Q−3)_+>784U, then at R the lower bound is strictly above U/R0, itself at least U/R_min. This point matters: R denotes the chosen pair's lower speed and need not be the minimum across all seven.

For descending L_i this condition holds exactly when for some positive j,
```
R0 · (L_1+…+L_j) > 784U + j(Q+3).
```
Thus the shortest runs never incur a negative cost and no separate half-window reservation is needed.

## Exact cutoff bank

Use the other two branches from the [source](https://github.com/eliottcassidy2000/each-problem/commit/ad0404ef7173fe11f6e829aa534e50f63d82df77) at the revised Q. The listed R0 are sufficient for every normalized gcd-one core with this h. The last column is the core maximizing the clipped large-q cost at the listed Q.

| h | normalized cores | Q | R0 | worst large-q core |
|---:|---:|---:|---:|---|
| 6 | 1 | 76702 | 1005141 | 1,2,3,4,5,6 |
| 7 | 6 | 67576 | 1257455 | 1,2,3,4,5,7 |
| 8 | 21 | 53570 | 1454681 | 1,2,3,5,7,8 |
| 9 | 56 | 49783 | 1732960 | 1,2,5,7,8,9 |
| 10 | 126 | 56766 | 2178803 | 1,4,6,8,9,10 |
| 11 | 252 | 116277 | 5538892 | 1,4,7,9,10,11 |
| 12 | 461 | 172576 | 7213742 | 1,4,7,10,11,12 |

Replay: use grid denominator D=14·lcm(1,…,12)=388080. For each six-subset C⊂[1,h] with max h and gcd 1, intersect the good intervals [(14j+1)/(14v),(14j+13)/(14v)] for v∈C and 0≤j<v. Sort integer run lengths at denominator D. The exact large-q certificate is R0·prefix_length_integer > D·(784U+j(Q+3)) for at least one prefix. All 923 normalized cores pass. Independently check R0 m_h ≥4c_h, R0 m_h>196U, (56g c_h+1+U)/R0+8g/(Q+1)<δ_h with g=floor(12/h), and the cited grid count for q=29, all in rational arithmetic. The maximum ceil(R0/h) is ceil(7213742/12)=601146. This improves 1940513 by a factor exceeding three; the remaining bottleneck still includes the small-q conditional floor, not merely the number of windows included here.

Three archive lenses: [unmarked wheel endpoint law](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/gilbreath_granville_short_quenched_poisson_gamma_20261214.md) cautions against replacing a named physical run by global density, [two-flip Ferrers register](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/prescribed_start_primegame_f1_20261203/REGISTERS.md) uses a rank-ordered prefix shelf instead of a scalar read, and [marked FCC local gates](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/littlewood-pollock-fcc-quartet-two-local-gates.md) distinguishes a local certificate from the separate physical height condition. The direct ancestor already removed the comparison determinant; this note does not turn its surviving cutoff into a finite answer for all seven exterior speeds.
