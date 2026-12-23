# Kind-Pasteur S27: a factor-sensitive finite cap for hereditary spectra

[Audited chart proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s27_chart_spectrum_20261113/PROOF.md).

For a hereditary class of tournaments, let H>1 be a proposed Hamilton-path count and let f(n) be the inherited increasing strong-count floor. Set B(d)=max{n≥3:f(n)≤d}, with infeasible d discarded. The archive uses the floor to bound each strong component. The following additive cap bounds the **whole singleton-free witness** with a divisor-only recursion:
```
M(1)=0,
M(H)=max { B(d)+M(H/d) : d>1, d|H and d is an admissible strong count }.
```
It is enough to use any superset of possible strong counts in the class. Empty maxima mean impossibility. Proof: any witness remains in the class when singleton SCCs are deleted, the remaining component counts multiply to H, and each component's order is at most B of its count. Induct on H. This is only a cap; accepting just because a factor list exists is invalid for the chart class, which is not closed under ordinal joins.

A closed special case is the prime-power rail. If H=p^a and every admissible p^b has B(p^b)≤b B(p), then M(H)=a B(p), provided the superset includes p itself. For p=3 the explicit floor verifies the inequality: f(n)≥5^((n−1)/3), since 3>5^(2/3). At n=3b+1 this exceeds 3^b. Thus B(3^b)≤3b and the cap 3a is attained in the class by the ordinal sum of a directed triangles, which lies in the unswitched grammar. Neutral padding and other chart realizations need not attain every size. This gives an optimal **upper limit on singleton-free witness sizes** on the 3-power rail; it does not claim minimal witness order or global coverage.

This distinguishes additive order budgets from the product of allowable scalar factors, as in S266's variable strong-component counts and S276's separate neutral reservoirs. It remains an exact finite cap, not an efficient unrestricted decision algorithm.
