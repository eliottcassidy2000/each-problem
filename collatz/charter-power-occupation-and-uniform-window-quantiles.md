# All powers of the Collatz occupation identity and window quantiles

This extends the [charter discrepancy occupation identity](https://github.com/eliottcassidy2000/each-problem/commit/bbc1f7904992e3f324c549765ea4564e1c5ccc86). We only consider the actual positive ordinary Collatz map, not independent parity tapes. Reset at any actual starting state y=x_a. In an interval of p steps let k_j be the count of odd inputs up to local time j, D_j=k_j−j log_6 2, F_j=6^(−D_j), E_j=x_(a+j)F_j. The original identities F↦2F (even), F↦F/3 (odd), E↦E+F/3 (odd) hold with F_0=1, E_0=y.

## Exact positive-power identities

For every real s>0, including repeated-state finite windows, put A_s=(2^s−3^(−s))/(2^s−1). Then
```
sum_(0≤j<p) F_j^s
 = A_s sum_(0≤j<p, x_(a+j) odd) F_j^s + (F_p^s−1)/(2^s−1).
```
Subtract 2^s F_j^s from F_(j+1)^s, sum, and divide by 2^s−1. At s=1 the odd sum is 3(E_p−y), so the peer's coefficient 5 is recovered. The shortcut analogue uses multipliers 2 and 2/3 and replaces 3^(−s) by (2/3)^s. These coefficients need not be compared at equal p: ordinary and shortcut lengths differ.

## Actual moving-window bound

Write H=H_2(log_3 2)=0.9499555…, B=log_3((log_3 2)/(1−log_3 2))/H−3/2. The archived [shortcut ballot proof](https://github.com/eliottcassidy2000/math/blob/7b38a14cd16502c890e604edbd7fc6f373cb99cd/research/collatz-thin-orbit-logarithmic-ballot-improvement.md) gives a seed- and length-independent count O(L(X)) of visits below X in every distinct segment, where L(X)=X^H (log X)^B log log X for sufficiently large X. The charter analogue follows because every extra charter point 3u+1 is twice its shortcut successor; the terminal unmatched one costs at most one. Use L(max(16,X)) with a constant enlargement for bounded X.

Dyadic shell summation of the distinct-state reciprocal count, separately for the actual shortened orbit starting at y, gives E_p≤C y with C absolute, as in the [bounded carry proof](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/collatz-thin-orbit-bounded-normalized-carry-and-record-drift.md). Therefore every j<p with D_j≤W has x_(a+j)=E_j 6^D_j≤C y6^W. For every distinct segment,
```
# {0≤j<p : D_j≤W} ≤ C' L(max(16,C y6^W)).
```
The bound is separate from the F^s identity; it requires the visit bound and carry bound on that same actual nonrepeating trajectory.

For p large let Q_p=p^(1/H)(log p)^(−B/H)(log log p)^(−1/H). Then L(cQ_p)/p tends to H^(−B)c^H for any fixed c>0. Hence for each fraction 0<ε<1 there is c_ε>0, independent of the marked origin and p, such that at most εp of a distinct segment's indices have D_j≤log_6(c_ε Q_p/y). In particular for a fixed initial seed, the necessary record fence becomes a quantile fence, with the same two logarithmic corrections. If y itself grows with p the term −log_6 y cannot be omitted. This leaves unbounded regime I open.

For s>H, dyadic shells also give the actual weighted taper
```
sum_(j<p, x_(a+j)≥M) F_j^s
 ≪_s y^s M^(H−s)(log M)^B log log M,   M≥16.
```
At s=H the same argument controls the sum with 16≤x_(a+j)≤M by O(y^H (log M)^(1+B) log log M), since B≈−0.98621>−1; it does not prove critical convergence. An escaping orbit has finite total mass for every s>H; its full-clock limit is A_s times the odd-clock mass minus 1/(2^s−1). Its exact convergence abscissa in s is limsup_(X→∞) log N(X)/log X for its own counting function, not necessarily the uniform upper H. Indeed E_j/y stays between one and C, and summing 1/x^s over the visited states converges above this abscissa by shells and diverges below it by lower-bounding the partial sum by N(X)/X^s. The abscissa itself says nothing at equality.

## Cross-checks and archive connections

- [Pair-normalized Pascal cap](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122): normalize on the actual selected marks, not on all formal input words. Here the dyadic shell source is the actual orbit before resetting, not an independent word sample.
- [Full deletion-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633): a scalar summary need not control localized profile; the quantile bound has every origin priced by its own y.
- [Two-scale hierarchical cone clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee): exact separation before factorization; here each homogeneous step has its literal multiplier, with a terminal correction, not an independence product.

Atlas adjacency: the marked-read atlas's A20 separates the exponent from the scale change. Here one must keep the origin height when translating a uniform absolute visit bound to a discrepancy bound. No claim of ordinary convergence or exclusion of unrestricted divergent trajectories.
