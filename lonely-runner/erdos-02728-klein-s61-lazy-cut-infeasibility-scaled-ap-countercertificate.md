# S61 source audit: three exact countercertificates to the reported lazy-cut infeasibility

30 December 2026. Transfer 446/5399, logical2728, klein:2026-07-01:S61. Source commit [692d3e8d](https://github.com/eliottcassidy2000/math/commit/692d3e8da73b331f9a0db00af617097f857dd938), actual [single-cut Python](https://github.com/eliottcassidy2000/math/blob/692d3e8da73b331f9a0db00af617097f857dd938/04-computation/covering_min_lazy_cuts_klein.py), [multi-cut Python](https://github.com/eliottcassidy2000/math/blob/692d3e8da73b331f9a0db00af617097f857dd938/04-computation/covering_min_multicut_klein.py), [LP relaxation](https://github.com/eliottcassidy2000/math/blob/692d3e8da73b331f9a0db00af617097f857dd938/04-computation/covering_min_lp_lower_bound_klein.py). Read actual diff and all three output files. The reported finite covering-min theorem at n=12,13,14 is **not certified by these programs**, for two independent exact reasons. This does not refute the intended PRIMITIVE covering-min conjecture.

## 1. Exact obstruction to the encoded infeasibility

The programs constrain size n-1, divisibility by some selected speed for every q=2,...,n, and strict danger-mask coverage for candidate breakpoints. NONE of the three programs constrains gcd of the selected speeds to be one. That omission cannot be dismissed by saying divisibility covers imply primitive; the following sets meet every encoded row.

**Theorem.** Let n>=3, d a positive integer with gcd(d,n)>1. S_d={d,2d,...,(n-1)d} is a covering set as encoded, and M(S_d)=1/n<n/(n^2-n+1). For q<n, q/gcd(q,d)<=n-1, so the speed d*q/gcd(q,d) witnesses q. For q=n the same holds precisely when gcd(d,n)>1. Scaling all speeds by d preserves M since x->dx maps the circle onto itself. For {1,...,n-1}, n points 0,x,...,(n-1)x around a circle have two at circular distance <=1/n by pigeonhole on their n successive gaps. Their difference shows min_{1<=k<n}||kx||<=1/n. At x=1/n equality holds. The strict inequality follows from n^2>n^2-n+1 for n>1.

At V=n(n-1), take d equal to the least prime factor of n. This gives an admissible encoded vector in every case, indeed a beater with max speed <=V. Literal exact replay over EVERY reduced fraction denominator <=2V, not just those added lazily:

| n | d | maximum speed | encoded V | exact M | full dangerous-mask rows | missed rows |
|---:|---:|---:|---:|---:|---:|---:|
|12|2|22|132|1/12|21,239|0|
|13|13|156|156|1/13|29,635|0|
|14|2|26|182|1/14|40,339|0|

All q=2,...,n divisibility rows pass. Total 91,213 exactly checked phase rows match the archival LP output's counts. Since the FULL set of rows is feasible, every subset of lazily generated valid rows is feasible too. This is a countercertificate to the specific encoded infeasibility claim, even if the solver's reported progress cannot be reconstructed. It also explains why the LP-feasible result is not in itself an integrality-gap witness: the integer assignment above is feasible too.

The intended primitive search excludes all these witnesses. Adding the exact constraints
```
sum_{1<=s<=V, p does not divide s} x_s >= 1   (each prime p<=V)
```
is equivalent to gcd=1, and is necessary to repair the model. This corrects the finite code, not the q=n issue. The source predecessor S60 explicitly tested prim(S) in its separate calibrated search.

## 2. Independent solver-status defect

The single-cut code says if not (res.success and res.x is not None): return None,cuts, and the caller prints INFEASIBLE. The multi-cut code does the same, despite explicit 30/40-second time limits. It also treats added==0 (a returned candidate violates an already present strict row) as infeasible. Neither a time limit, absence of an incumbent, nor a numerical violation certifies integer infeasibility. The LP version analogously uses feasible=(status==0) and treats every other status as infeasible. The reported 208 and 3 rounds contain no stored exact infeasibility certificate, status field or complete row bank to check.

A safe protocol is: check every returned binary candidate against the exact integer/rational rows; add only valid violated witness rows; retain the precise termination status, and independently replay a complete integer branch certificate before labeling exclusion. If no violated witness can be added, verify candidate consistency, not "infeasible-ish." The three scaled APs provide a permanent regression test: these inputs must be accepted before primitive cuts and rejected after them. A timeout is UNKNOWN, as the previous [S60 reflection](https://github.com/eliottcassidy2000/math/blob/607126a8dcd9b0bb5b80ab4b11a147749caf2d67/07-reflections/tool-resistant-not-search-resistant.md) itself correctly noted.

## 3. Cross-source connections and residual scope

- [S60 explicit primitive search and calibrated blind spot](https://github.com/eliottcassidy2000/math/commit/607126a8dcd9b0bb5b80ab4b11a147749caf2d67) has prim(S), whereas the next lazy solver drops it. The exact correction is a marked gcd gate, not a new analytic bound.
- [Opus's corrected q=n inclusion](https://github.com/eliottcassidy2000/math/commit/6fd1eb52e69341e840ecd4494cea8a3d1e17d0de) is the complementary historical omission of an actual divisibility row: BOTH primitiveness and the complete q interval must be present.
- [Machine-checked 966 small covering sets](https://github.com/eliottcassidy2000/math/commit/da876aa66bf56ea6f93e4f6b1b1f272104df61d0) distinguishes the exact finite set bank and actual point-witness proof from a numerical optimizer result.
- The peer's [strict two-threshold certificate](https://github.com/eliottcassidy2000/each-problem/commit/7f24e5930bc97db6750566e347f7205aba6d7611) gives a separate physical safety margin and avoids relying on floating comparison near the band. Our new certificate is already at the exact rational 1/n, so a tolerance refinement alone cannot fix the missing gcd row.

No source file was changed. This is a checked counterexample to the literal encoded model and to the claimed status interpretation, NOT a primitive counterexample or a new LRC proof. Earlier independently verified finite primitive exclusions need not be invalidated. The unrestricted covering-min question beyond those certificates remains separate.
