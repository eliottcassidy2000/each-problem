# Exact-mean proof of the growing Walsh escort transition

At fixed half-degree k and spare-vertex count g, with 2≤g≤k, put d=g−c, where c is the number of nontrivial components. Tilt the shell by positive per-component weight w in the [reciprocal chart](https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51). Energy uses w=2; uniform physical supports use w=1/2. Conditional on c both give the same uniform physical support, so total variation between the physical measures is exactly that between their defect laws.

Write m=k−g+1 and λ=g(g−1)/(wm). The consecutive ratio is f(d)/(d+1), with f(d)=(g−d)(g−1−d)/(w(m+d)), decreasing to zero at d=g−1. Summing the recursion yields E D=E f(D) and E[D(D−1)]=E[D f(D)]. Consequently Var D=E D+Cov(D,f(D))≤E D. Also for 0≤d≤g−1,
```
0 ≤ λ−f(d) ≤ λ d (1/g + 1/(g−1) + 1/m).
```
For the upper bound factor f/λ as (1−d/g)(1−d/(g−1))/(1+d/m), and bound one minus the product by the sum of the three losses. Thus 0≤λ−E D≤λ²(1/g+1/(g−1)+1/m).

Relative to Poisson(λ) the pointwise likelihood ratio of D decreases, by the consecutive ratio test (and is zero past the finite support). This implies stochastic domination by the Poisson variable: the difference of probability masses has at most one sign change, from positive to negative. Couple by common quantiles. The probability of any difference is at most the expected integer gap, proving
```
TV(D,Poisson(λ)) ≤ min(1, λ²(1/g+1/(g−1)+1/m)).
```
For fixed w and g=o(k), the error bound is O_w(g³/k²). This is a TV approximation with a potentially diverging Poisson parameter up to g=o(k^(2/3)).

If g²/k→s finite, the two physical measures converge in TV distance to the distance between Poisson(s/2) and Poisson(2s), using the above error and continuity of Poisson laws in the parameter. If g²/k→∞ while g=o(k), their means are asymptotic to g²/(2k) and 2g²/k and their variances are O(g²/k). The common threshold g²/k separates the two, by Chebyshev, with TV ≥ 1−O(k/g²). No independent-edge or signed-Walsh-tail assertion is used. The [joint spacing read](https://github.com/eliottcassidy2000/each-problem/commit/96bb7b82953933037de50c5a0632f674ead860df) makes explicit what both laws retain after conditioning.
