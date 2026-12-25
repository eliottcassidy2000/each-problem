# Graded carousel fibers change the physical Gumbel threshold

Begin with the [exact anchored-gap deck and homogeneous Gumbel law](https://github.com/eliottcassidy2000/each-problem/commit/5cae66ec3df2930ed08299b6ae60b802a5462933). On the j-th factor R_(2m+1) of an ordinal join, replace every site by a transitive fiber of size b_j=floor(b(1+c(j/k)^r)), where j=1,…,k, c,r>0 are fixed, m≥1 may vary, and log k=o(b). Only the original primitive regular-GLMY class is tracked. One can use the natural projection of a transitive blow-up to its occupied-site card, or the single-fiber contraction in the [integral blow-up construction](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798). The top inclusion hits the primitive class if and only if every coarse factor has no gap larger than m.

Write L=log k, n=2m+1, C=∫₀^∞exp(−c y^r)dy=Γ(1+1/r)c^(−1/r), and A(v)=n(1−e^(−v/m)). For physical independent site retention p set β=−mb log(1−p). Then at
```
β = L − (1/r) log L + log(C A(L)) + x,
```
the probability of preserving the class tends to exp(−e^(−x)), also for a uniformly sampled subset of exactly round(p n Σ_j b_j) physical sites. No growth assumption on m is needed.

## Finite hazard and the bottleneck layer

Write w_j=b_j/b. Different fibers have independent coarse occupation, with empty probability e^(−βw_j/m) in factor j. The exact failure probability there is
```
f_j = e^(−(n/m)β w_j) + A(β w_j)e^(−β w_j).
```
The first term corresponds to an empty factor. The second is the anchored transitive-card count. In this exact hazard coordinate there is no Taylor-loss condition on log²(k)/m.

Uniformly in m, 1≪L and 1≲A(L)≤3L. Consequently β=L+O(log L). Integer rounding in w_j changes βw_j by o(1) uniformly. By concavity of A and A(0)=0, for positive v,w the ratio A(v)/A(w) lies between min(1,v/w) and max(1,v/w). Thus A(βw_j)/A(L)→1 uniformly on bounded rescaled positions y_j=L^(1/r) j/k, and the ratio is O(1) everywhere. On those bounded positions the exponential ratio is e^(−β(w_j−1))→exp(−c y_j^r). The global terms after removing A(L)e^(−β) are bounded by a constant times exp(−(c/2)y_j^r), so Riemann sums and the integrable tail give
```
Σ A(βw_j)e^(−βw_j) ∼ k L^(−1/r) A(L)e^(−β) C = e^(−x).
```
The first sum in f_j is O(k e^(−2β+o(1)))=o(1), and max f_j=o(1). The independent survival product has the claimed limit. More precisely the rescaled indices of failed factors converge to a Poisson point process on [0,∞) with intensity e^(−x) exp(−c y^r)dy/C: the same sums on any bounded interval give the limiting means, and the product of rare Bernoulli generating functions for disjoint intervals gives independent counts. This retains the named locations: asymptotically a vanishing fraction of the factors carry nearly all the failure risk.

## Exact physical survivor count

Use one system of iid uniform vertex priorities for Bernoulli and fixed-count sampling. Shift x by ±ε with ε>0 fixed. The expected total survivor numbers then differ from the central expectation by Θ(kε), since p=1−exp(−β/(mb)), β/(mb)=o(1), and the total vertex count is Θ(kmb). Their variances are O(kL). Thus each Bernoulli size brackets the rounded central size with probability tending to one. Preservation of the original class is increasing under adding sites, so squeeze and send ε to zero. For the marked process, failure counts in any fixed location interval instead decrease monotonically; the expected difference of the bracketing counts tends to (e^(ε)−e^(−ε)) times the limiting interval intensity at x. Markov's inequality followed by ε→0 gives the same point-process limit under exact-budget sampling.

When m≫L, log A(L)=log L+log 2+o(1); the log-log coefficient is 1−1/r, not the homogeneous coefficient 1. In particular a linear grade r=1 removes the log-log term in β. For fixed m, log A(L)→log(2m+1) and the coefficient is −1/r. These are structured ordinal joins, not a result about arbitrary highly connected tournaments or a general H₂ statement.
