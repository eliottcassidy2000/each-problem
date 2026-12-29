# K-ary matrix orbits: exact second asymptotic Burnside correction
2026-12-29. Transfer of [S51's k-ary OEIS enumeration](https://github.com/eliottcassidy2000/math/commit/df9f69a7a0b1ba69a35168d840dea11aac29e729). The sequence is [OEIS A242095](https://oeis.org/A242095), square matrices under independent row, column, and alphabet permutations (not tournament A000568).

For fixed integer k≥2, let M_k(n) count equivalence classes of n×n matrices over k available symbols under S_n×S_n×S_k. Then as n→∞,
```
M_k(n) = k^(n²) / [(n!)² k!] · [
  1 + 2 binom(n,2) k^(−n)
    + binom(n,2)² k^(−2n+2)
    + (4 binom(n,3)+6 binom(n,4)) k^(−2n)
    + O_k(n^6 k^(−3n+4))
].
```
The decisive second correction is a **simultaneous row and column transposition**, with two fewer orbit deficits than independent transpositions on one shore. It is not captured by multiplying separate first-order probabilities.

## Proof
For row permutation σ and column permutation τ, the cell permutation has cycles of length lcm(i,j) with multiplicity gcd(i,j) per pair of row/column cycles of lengths i,j. For identity alphabet permutation, a matrix fixed by this action has exactly k choices per cell orbit. Write D=n²−#cell cycles, so its relative contribution to Burnside normalized by identity is k^(-D). For a nonidentity alphabet permutation the contribution is at most that, and each fixed cell must use an alphabet symbol fixed by the alphabet permutation.

The identity term is 1. A single row or column transposition reduces cell orbit count by n: exactly 2 binom(n,2) choices. One transposition on each shore acts on their 2×2 intersection as two cell transpositions instead of four separate moves, and gives D=2n−2, with binom(n,2)² choices. A 3-cycle on one shore gives D=2n, with 4 binom(n,3) choices (two cyclic orientations, two shores). Two disjoint transpositions on one shore likewise give D=2n with 6 binom(n,4) choices.

For rigorous remainder control let s,t be moved row and column counts, u=s+t. Only (n−s)(n−t) cells are fixed; every moved orbit has length ≥2. Hence
```
D ≥ [n(s+t)−st]/2 ≥ nu/2−u²/8.
```
The number of permutations for given s,t is ≤n^(s+t). For u≤4 the only missing cases are a single 4-cycle, deficit 3n (supports 1 cannot occur); for u=5 the possibilities are a 5-cycle, 3+2 on one shore, or 3 and 2 across shores, all with deficit ≥3n−2 by direct orbit counting. For u=6 the general bound gives integral D≥3n−4. These total O(n^6 k^(−3n+4)). For fixed 7≤u≤12 the lower bound nu/2−u²/8 is at least (7/2)n−18, so their polynomial multiplicities are negligible versus the displayed error. For 13≤u≤n we have D≥3nu/8, and the sum is bounded by the geometric tail in n k^(−3n/8), also negligible. For u>n use D≥nu/4≥n²/4 and the entire permutation count ≤(n!)², exponentially negligible on the quadratic scale. This proves the row/column error.

If the alphabet permutation is nontrivial, either s,t≤n/2, giving at least n²/4 fixed cells which each lose at least two symbols, hence relative factor ≤((k−2)/k)^(n²/4); or one moved support >n/2, giving D≥n²/4. Summing over ≤k!(n!)² group elements remains exponentially negligible. Divide by the Burnside group size to obtain the formula.

## Relation to the archived computations
This is an asymptotic expansion with rigorous error, not a new large-index decimal extension. It also shows why treating the row/column symmetries as independent misses the leading *second* correction: their intersection is a named 2×2 block. In a uniform random k-ary matrix the leading stabilizer excess is 2 binom(n,2) k^(-n). The leading probability of at least one symmetry has the same asymptotic: identical-row or identical-column pair events give this leading sum, their pair intersections have deficit at least 2n−2, and all other symmetry events have negligible union mass by the same bounds. Exact higher probability corrections need account for multiple stabilizers, and are not inferred from the expected stabilizer.

This parallels the [tournament metagraph physical query result](https://github.com/eliottcassidy2000/each-problem/commit/ae7c60c00c1121bad72adcfd6d1bb544f563a89c) only in its need to retain named contacts. Row/column/symbol orbits are not tournament isomorphism or Hamilton-height orbits. No general complexity or open tournament count formula claimed.
