# The Plasma continuation gap-law barrier survives sublinear deviation cuts

Source pass, 2026-12-25: [stopping_times_rates.tex L831–1040](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L831-L1040). Read the two alternating groups, adjacent-block budget, reference tilt, full gap-law limitation, and largest continuation atom. The source derives uniform high-residue probability 2^(-ell+o(m)) in its stated range 47/142; it explicitly leaves open whether the restricted blocks can beat its full-gap-law obstruction. Here is an exact diagonal calculation which answers one aspect of that question. This is not a new continuation theorem or a Collatz proof.

## Exact escort law on named gaps

Let G=(g_1,...,g_k) be independent geometric gaps with P(g=j)=lambda(1-lambda)^(j-1), j>=1, and lambda=log_3 2 in the source. Set D=sum g_i. Let R(G) be their named residue map (the argument needs only that equal gap lists give equal residues). For any deterministic subset E of lists, the restricted, UNNORMALIZED pushforward Y_E has
sum_r Y_E(r)^2 >= sum_{G in E} P(G)^2 = c^k P_*(E),
where c=lambda/(2-lambda), and P_* is iid geometric with parameter b=1-(1-lambda)^2. Indeed the pointwise squared gap mass is c times b(1-b)^(j-1). This is exact for arbitrary E, not just length conditions. More generally summing the q-th powers for integer q>=2 gives an analogous diagonal with b_q=1-(1-lambda)^q and c_q=lambda^q/[1-(1-lambda)^q]. Residue aliases may add mass; no upper bound on actual residue collisions is inferred.

## Fixed length and own-slope deviation

Condition on D=d. Gap lists correspond bijectively to binary words of length d with k ones, last bit 1 (positions of first k-1 ones a uniform subset of {1,...,d-1}). Let S_t be the ones seen through t. Put E(d,k,u)={D=d, max_t |S_t-kt/d|<=u}. There are B(d,k,u) such words. At each t<=d-1, S_t is hypergeometric with mean (k-1)t/(d-1), within 1 of kt/d. Hoeffding's sampling-without-replacement bound and a union bound give
B/C(d-1,k-1) >= 1-2d exp[-2(u-1)^2/d] for u>1.
Thus for u=d^(2/3) or any u>>sqrt(d log d), and d/k in a compact subinterval of (1,infinity), the fraction tends to 1. Same discrepancy bound for the reversed word because total count k is fixed. In particular d=round(k/b) is a ternary block, b>lambda; every such word satisfies every fixed positive relative deviation allowance for large k. Stirling's formula yields P_*(D=d)=Theta(k^(-1/2)), so
sum_r Y_E(r)^2 >= c^k exp[-O(log k)].
This barrier on a restricted, single length, sublinear-deviation family is the same exponential one as for the whole law. It is stronger than the source's example of a maximally imbalanced word; eliminating long initial zero bursts cannot remove the diagonal obstruction. It does NOT show the source's chosen exponent 47/71 is optimal (gap full-law upper limit for 2/r-1 is ~0.7051556 rather than ~0.66197).

## What count cuts really buy

For d/k→1/rho with 0<rho<=1, fixed-length diagonal mass has rate
-(1/k) ln(sum_{G in E}P(G)^2) → -ln c + D_KL(Ber(rho)||Ber(b))/rho
whenever u>>sqrt(d log d). Derive by substituting the binomial coefficient and Stirling, or by treating D=d as the last-success negative binomial event under P_*. At rho=1 the formula holds directly, with D=ln(1/b). For a closed density interval I in (0,1] the exponent of the identical-list mass after summing allowed lengths is the minimum of that expression over I (at most O(k) lengths); it equals -ln c exactly when b in I. For rho in (0,b), the derivative of D_KL(rho||b)/rho is ln[(1-b)/(1-rho)]/rho^2<0. So any upper cutoff rho<=rho_max<b separated from zero produces a strictly stronger diagonal exponent, and the best diagonal contribution occurs at rho_max. In normalized probability on the fixed first/last count block the diagonal instead is 1/B. At rho=lambda the unnormalized exponent in log_3 units is the binary entropy H_2(lambda)=0.949955527..., as is the normalized exponent; at the dangerous density b=0.863787153..., the original unnormalized exponent in log_3 units is log_3((2-lambda)/lambda)=0.705155598....

The source's low-deviation partition is based on deviation from each block's *own* count slope, not from lambda. This explains why a restriction to sufficiently moderate density, or an explicit charge on the change from lambda to the squared-law typical density, is needed before hoping for improvement from this method. The conditional tilt must be paid in the full two-group comparison and actual residue collision aliases still require a separate upper bound. A count restriction to lambda is not justified for arbitrary source blocks.

## Replay

Exact integer ballot-strip DP (last bit fixed):
```python
from math import comb, ceil, log
lam=log(2)/log(3)
b=1-(1-lam)**2
for k in (20,50,100,200,500,1000):
    d=round(k/b); u=ceil(d**(2/3))
    p=[1]+[0]*(k-1)
    for t in range(1,d):
        p=[(p[j]+(p[j-1] if j else 0)) if abs(d*j-k*t)<=d*u else 0 for j in range(k)]
    print(k,d,u,p[k-1]*10**9//comb(d-1,k-1))
```
Observed scaled ratios: 1000000000 for k<=500 on these rows, 999999999 at k=1000. (The display at k=500 is exactly full; all calculations count words, not independent sampled Collatz roots.)

## Independent links

- [Fixed weight repunit carry variance](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/hardy-mersenne-sharp-total-variation-constant-and-carry-variance.md): conditioning on total weight creates a marked variance statistic; here a collision conditioning changes the actual typical weight before performing the residue pushforward.
- [Paley cluster distinct-vertex filter](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/01-canon/theorems/THM-438-paley-cluster-integrals-are-catalan.md): crossing terms need a separate count, just as equality of whole gap lists is only one identifiable part of the residue collision sum. No Paley asymptotic is used.
- [Tied Pascal cuts and fitted KL rate](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/results/kaczynski_gram_split_cover_and_pascal_tied_scales_20261212.md#L45-L60): separates exponential tilt from ordered path factor; here the own-slope filter keeps the tilted typical family and costs only subexponential mass.
- Peer connection: [Lagrange's all-native-prefix census](https://github.com/eliottcassidy2000/math/commit/1c0f4c6783eff7abd6af996d1e1faa034eb78cb8) separately weights named dyadic survivors after a ternary union; an average over entire classes cannot be charged again. The same distinction here is between unnormalized restricted mass and normalized fixed-count law.
