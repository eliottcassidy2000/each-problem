# S110: longest even-path components distinguish the Walsh energy escort

[Historical S110](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3) correctly proves odd Walsh cancellation and even-run support magnitude, but its attempted grand numerator is false past the third shell. The canonical [corrected formula](https://github.com/eliottcassidy2000/math/blob/8c2da35e38bac37605e900f6f05e43327d12f434/01-canon/theorems/THM-201-grand-energy-formula.md) now reads the spectator coefficient. Recent [Delannoy escort work](https://github.com/eliottcassidy2000/math/blob/8c2da35e38bac37605e900f6f05e43327d12f434/research/delannoy-escort-sharp-bayes-error-marked-wedge-cost.md) resolves full-support Bayes separation via the number of components. Here we discard even that count and observe only the longest component.

Take all nonzero Walsh supports of degree 2k on n=2k+g vertices (g>=1). Each support is a union of r disjoint even paths with half-lengths summing to k; its unnormalized squared coefficient scales as 4^r. Give each named support equal weight (U) or weight equal to squared Walsh coefficient (E). By labeled embedding and reversal/ordering division, their component-number weights are in both cases
```
W_w(r)=w^r binom(g,r)binom(k-1,r-1), 1<=r<=min(g,k),
w=1/2 for U; w=2 for E.
```
Conditional on r, randomly ordering the path components gives exactly a uniform positive composition (l_1,...,l_r) of k. No independence of path lengths is assumed. Write M=max l_i, half the physical longest even path length.

## Exact distribution and marked extreme-value law

All finite parameters admit the exact conditional CDF
```
Pr(M<=L|r)
 = sum_{j=0}^r (-1)^j binom(r,j)binom(k-jL-1,r-1)/binom(k-1,r-1).
```
By inclusion-exclusion, impose l_i>=L+1 on each of j named parts and subtract L from each; all nonpositive-composition terms are zero. Likewise the factorial moment of the count of oversized parts is (r)_j times the ratio of the two binomial coefficients.

Now let g/k→gamma in (0,infty). For weight w define rho_w in (0,min(1,gamma)) by
```
rho_w² = w*(gamma-rho_w)*(1-rho_w).
p_w=1-rho_w, A_w=-log p_w.
```
For precise moving centering use gamma_k=g/k, rho_{w,k}, p_{w,k}, A_{w,k}, and R_* =k rho_{w,k}. Then for every bounded real displacement of L from log(R_*)/A_{w,k} (integer L),
```
Pr_w(M<=L) = exp(-R_* p_{w,k}^L)+o(1).
```
This is the lattice extreme-value law (no universal continuous Gumbel centering asserted). In particular M/log k→1/A_w in probability.

Proof: weight ratio W_w(r+1)/W_w(r)= w(g-r)(k-r)/(r(r+1)) is decreasing. Its log derivative in the interior is -1/(g-r)-1/(k-r)-1/r-1/(r+1), bounded between negative constants divided by k on the band around R_*. The mode is within O(1) of R_* by the ratio equation. Summing log-ratios on either side gives probability of |r-R_*|>k^(3/5) at most O(k exp(-c k^(1/5))); farther tails only decrease faster by monotonicity. On the inner band and L=O(log k), each fixed j has
```
binom(k-jL-1,r-1)/binom(k-1,r-1)
= product_{h=0}^{jL-1} (k-r-h)/(k-1-h)
= (1-r/k)^(jL)*(1+o(1)).
```
Uniformly there, (1-r/k)^L / p_{w,k}^L→1 and r/R_*→1; the factorial moments of oversized-part count converge to those of Poisson(R_* p_{w,k}^L) along any subsequence with bounded limiting mean. Tightness and moment determinacy give the displayed probability. For subcritical/supercritical thresholds the same first/second moments or the tail bound below give concentration of M/log k.

## A sharp information loss using only the longest component

Under E, rho_E>rho_U, hence A_E>A_U. The full support count distinction has an exponential Bayes-error rate in the proportional band by the previous escort work. In contrast the single observable M has equal-prior Bayes error
```
err_max(k,g) = (1/2)sum_L min(Pr_E(M=L),Pr_U(M=L))
             = k^(-beta+o(1)),
beta = A_E/A_U - 1 > 0.
```
Thus the single longest physical path does distinguish with probability tending to one, but exponentially more slowly than the full component count. At gamma=1, rho_E=2-sqrt(2), rho_U=sqrt(2)-1, A_E=log(1+sqrt(2)), A_U=-log(2-sqrt(2)), beta=0.6480433664....

For the upper bound choose threshold L=floor[(log R_U-2 log log k)/A_{U,k}], observing U iff M>L. Under E the first factorial moment bounds Pr(M>L) by k^(-beta+o(1)), uniformly inside the concentrated band. Under U, conditional on r, the uniform composition is iid positive geometric random variables with success parameter r/k conditioned on their sum k. That sum has probability binom(k-1,r-1)(r/k)^r(1-r/k)^(k-r) >= c/sqrt(k) by Stirling uniformly in the band. Thus
```
Pr_U(M<=L|r) <= C sqrt(k) exp[-r(1-r/k)^L],
```
which goes to zero faster than every power of k because the exponent is at least c'(log k)^2. The exceptional r-band has exponentially small probability. This proves the upper Bayes exponent.

For the lower bound take L=floor(log R_U/A_{U,k}). The U atom Pr(M=L) is bounded below by a positive constant: subtract the two adjacent lattice CDFs whose mean parameters are R_U p_U^L and R_U p_U^(L-1), uniformly bounded and separated. Under E both adjacent oversized-count means tend polynomially to zero. The first two factorial moments give Pr(M>L)=lambda_L(1+o(1)) by Bonferroni; here the rare mean lambda_L=r(1-r/k)^L and second factorial moment is O(lambda_L²). The uniform asymptotic in the central r-band and negligible outside-band probability imply Pr_E(M=L)=(1-p_E+o(1))R_E p_E^(L-1)=k^(-beta+o(1)). The contribution of this single atom to the optimal overlap yields the matching lower bound. This is a theorem about the energy-escort vs uniform-support distributions, not uniform Hamilton paths or a deterministic tournament.

## Exact verification

Enumerated every positive composition for k<=14, every r and threshold L, and checked 1015 conditional CDFs. For g=k in [8,16,32,64,128], exact integer mixture weights give longest-component-only Bayes errors 0.309753469, 0.285025087, 0.256344236, 0.225256152, 0.191342215. Finite convergence is slow; these are not used to infer the exponent. Replay:
```
for L=1..k:
 E_cdf_num=sum_r 2^r binom(g,r) sum_j(-1)^j binom(r,j)binom(k-jL-1,r-1)
 U_cdf_num=sum_r 2^(min(g,k)-r) binom(g,r) sum_j(-1)^j binom(r,j)binom(k-jL-1,r-1)
difference successive CDF numerators, normalize by totals at L=k,
sum half of minimum masses.
```

## Crosswalk

- [Component-impossibility audit](https://github.com/eliottcassidy2000/math/blob/8c2da35e38bac37605e900f6f05e43327d12f434/01-canon/theorems/THM-201-k3-component-impossibility.md) is a contrast: its components belong to a conflict graph of directed odd cycles, not our even-path forest. In both problems a size-only partition must first pass the physical-support test.
- [Walsh needle stalk](https://github.com/eliottcassidy2000/math/blob/8c2da35e38bac37605e900f6f05e43327d12f434/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md) keeps even physical run supports; this supplies a coarser extreme read.
- [Gold carrier packing](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/session91_packing_golden_carriers_20261029/README.md): physical paths retain their own lengths rather than only total weight.
- [Peer's positive monomial drop rate](https://github.com/eliottcassidy2000/each-problem/commit/b879d8eb951ebf9a88c0fdbe21f981490f886878) shows separate observables with matching leading large-deviation rates. In the escort problem the extrema-only observer gives a mathematically different polynomial rather than exponential information loss.
No claim that these probability laws solve Chan–Pak, Collatz, or Gilbreath.
