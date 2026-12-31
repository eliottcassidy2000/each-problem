# Opus S523: difference-closure characterization of the regular AP mechanism

Source [S523 regular polygon theorem](https://github.com/eliottcassidy2000/math/commit/85dc39e0cfc0c46989e13af3186f3dd6e8b130b5) says the initial-segment lonely times are exactly regular N-gons. The exact mechanism is difference closure, not the polygon analogy alone.

Let S={0}∪V with N distinct nonnegative integer sites and let h=1/N. Every pairwise circular distance at time t is ||(x−y)t||. If the positive differences of S belong to V, a lonely observer automatically certifies every pair. The N circular gaps sum to one, so global pair separation ≥1/N forces the regular polygon. Conversely regular polygon implies observer loneliness.

The finite positive-difference-closed sets S are exactly arithmetic initial segments {0,d,...,(N−1)d}. To see this take d=min S\{0}. Every x>0 in S can repeatedly subtract d (positive differences survive), giving a remainder in [0,d); minimality forces remainder 0. Starting at max S and subtracting d supplies every intermediate multiple. This proves the precise structural reason for the source AP equivalence, not an equivalence between arbitrary loneliness and regularity.

Quantify the failure. Define the named missing-pair bank
 D={ {x,y}⊂S: |x−y|∉V }.
At a lonely observer time ALL strict close pairs must be in D. Thus there are at most |D| short consecutive polygon gaps. Since each such gap contributes <1/N of negative deviation from uniform and total positive deviations equal total negative ones, the gap L¹ defect is ≤2|D|/N. Fixing observer at 0, the sorted rank-matched phases differ from regular positions by at most |D|/N (or the trivial bound 1 when smaller). A free translation can halve the latter bound, as in the [S542 near-regular argument](https://github.com/eliottcassidy2000/each-problem/commit/5f03505a4591f25f09b3ff6d122c77d0979aa44f). Multiplicity of missing differences matters: counting merely the number of distinct labels is not sufficient to bound the strict-pair bank.

There is a complementary arithmetic defect register. Join x to x+d in S when present. The resulting chains are disjoint contiguous d-progressions. Each chain start z other than 0 is necessarily >d (the 0-chain contains d), and z−d is missing from S, so the named pair {z,d} belongs to D. Therefore the number of such chains is ≤|D|+1. If D is empty, both the arithmetic chain cover and geometric defect collapse exactly to the AP. For a clock with repeated sector counts or unrelated gaps neither equivalence follows.

This is an exact abstract structure linking additive difference closure to the regular polygon, not a proof of any twin-prime/Goldbach conjecture or of general LRC.
