# S709: exact off-grid first-cell witness for the multiple-of-n core

Source [HYP-2286 reflection](https://github.com/eliottcassidy2000/math/blob/2518c8c3daf8715903ba6820490f98fac12f76ad/07-reflections/the-signed-lrc-is-blind-to-the-open-core-Cprime-s709.md). The archive asks for a genuine gauge-blind measure-side pair-sum tool, rather than the 2n−1 signed-distance observer. We prove an exact restricted tool; this does not prove the asserted global strict multiple-of-n conjecture or its equivalence to ordinary LRC.

Let n≥3, positive speeds v_i, and assume some n|v_i. For a grid time t0=m/n let r_i∈{0,...,n−1} be mv_i mod n, and b_i=r_i/n. Consider the first no-wrap cell immediately to its right, i.e. 0≤δ≤min_i(1−b_i)/v_i. (For the left, replace r_i by −r_i mod n; since distance is sign invariant the same formula applies.) At least one r_i=0.

## Exact cell maximum and pinch
The maximum of the minimum circular distances on this cell is
    H = min_(i,j) [v_i(n−r_j)+v_j r_i]/[n(v_i+v_j)].
For a threshold h≥0, the linear inequalities are precisely
    max_i (h−b_i)/v_i ≤ δ ≤ min_j (1−h−b_j)/v_j.
A zero residue makes the left bound nonnegative. The inequalities are equivalent to h no larger than every displayed pair fraction. At equality a minimizing pair gives a literal pinch time
    δ=(n−r_i−r_j)/[n(v_i+v_j)].
It is nonnegative because it is the common feasibility bound. Hence the formula is attained, all other constraints are already enforced, and the maximum uses a true pair sum rather than an unsigned set of residues alone. This is an all-height, O(k²) rational computation for k speeds.

## Exact strictness criterion
Put a=min{v_i:r_i=0}. Then H>1/n iff
    v_j < a(n−1−r_j) for EVERY j.
Proof: the pair numerator minus (v_i+v_j) is v_i(n−1−r_j)+v_j(r_i−1). If any r_j=n−1 the zero-residue i violates it; otherwise all nonzero-residue i have strictly positive difference. For zero-residue i the strongest inequality is i attaining a. This automatically requires max_{r=0} v < (n−1)a. If strict, the integer pair differences give margin H−1/n≥1/(2n max v_i).

For a unit m, a is independent of m and the condition is precisely
    r_j ≤ n−2−floor(v_j/a).
Consequently the first-cell witness question on all unit n-grid points is a finite intersection of literal residue arcs, with height caps obtained from actual speeds rather than a residue-only surrogate. A simple sufficient union tariff follows: for d_j=gcd(v_j,n), t_j=n/d_j>1, the number of forbidden unit markers for speed j is
    φ(n)/φ(t_j) × #{u∈(Z/t_j)^*: d_j u≥n−1−floor(v_j/a)}.
Reduction of units is onto with equal fiber sizes, and multiplication by v_j/d_j permutes units. For n-divisible speeds the forbidden count is 0 or φ(n) according as v_j<(n−1)a or not. If the sum of forbidden counts is less than φ(n), some marker works. This is sufficient, not necessary: forbidden sets can overlap.

In particular if all nonmultiples are <a, the only possible nonzero obstruction is a raw unit residue occurring at the upper endpoint n−1. If the zero-speed ratio is <n−1 and at least one unit residue is absent among the nonmultiples, choose a unit m taking that missing residue to −1. The entire bank is strictly loose. For prime n and n−1 speeds containing at least one n-multiple, missing a unit residue is automatic. This proves the specified multiple-of-n subfamily for all primes and the same conditional composite family, including repeated speeds and multiple divisible speeds provided the strict zero ratio holds.

## Scope and validation
The exact first-cell test can fail even when a later cell contains a strict witness. No assumption that grid-adjacent cells capture all maxima, that every tight configuration is on the construction side, or that modular pair sums alone determine M. The archive's gauge and grid-disjointness observations do not establish such claims.

Exhaustively tested every (n−1)-element subset of [1,2n] containing an n-multiple, n=3,...,8, at all n grid points. Independently enumerated both endpoints and all increasing/decreasing line intersections in the first cell, evaluating the minimum directly by exact rational cross multiplication. 82,728 cells, 24,294 strict, 43,762 with at least two zero residues, zero disagreements with the formula or strictness criterion. Independent proof audit confirms all inequalities. The union criterion is elementary counting on the exact unit fibers.
