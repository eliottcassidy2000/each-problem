# Transfer 671 — second-order Poisson law for the NUD succession count and sharp 9/(4e) distance

[Opus March 15 S89c](https://github.com/eliottcassidy2000/math/commit/8cc63f72a76c0033acf507f8ab1edde7cbac1fd4) computed W(27) by a large-memory subset DP, proposed a cubic g₁₁, and asked for an analytic W/NUD→e proof. The [later exact run kernel](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/05-knowledge/results/oeis_transfer_atlas_20261014h.md) already supplies the generating mechanism; here we extract a uniform second-order distributional correction and a sharp total-variation constant, not just a moment fit.

Let A,D count unit ascents and unit descents in a uniform permutation of [n], i.e. consecutive entries differing by +1 and −1. For fixed real q>0, let X_n(q) be A under the weighted distribution proportional to q^A 1[D=0]. Write P_n(t,v)=Σ_perm t^A v^D and W_n=P_n(2,0). The result is
`
E[t^X_n(q)] = exp(q(t−1)) [
  1+q(t−1)/n+
  {3q(1−q)(t−1)−q²(t−1)²}/n²+O(n^−3)].
`
The error is uniform on any fixed complex disk in t. Thus its coefficient expansion holds in total variation with summed absolute remainder O(n^−3), not just pointwise convergence.

## Proof from the oriented-run kernel

Put a=u−1, b=v−1, s=a+b, w_j=a^j+b^j. In the subset expansion, choose L of the n−1 consecutive-label edges, which break into c connected runs of positive lengths. Each run of length j must be uniformly directed to appear in a permutation, contributing w_j; contracting the selected edges leaves (n−L)! orderings. There are binom(n−L,c) placements for any ordered list of c run lengths. Therefore, normalized by n!,
`
P_n(u,v)/n! = 1 + Σ_(L≥c≥1) [(n−L)_c/(c!(n)_L)] [z^L](Σ_(j≥1)w_j z^j)^c.
`
Here (n)_j falling factorial and only valid placements contribute. Set defect d=L−c. The coefficient ratio normalized by n^(−d) has logarithm
`
log[(n−L)_c n^d/(n)_L]
 = −(c²−d(d−1)/2)/n
   −(Σ_(j=0)^(c−1)(c+d+j)²−Σ_(j=0)^(c+d−1)j²)/(2n²)+...
`
The needed defect shells are:
- d=0: run weight s^c, ratio 1−c²/n+c²(c−1)²/(2n²)+O(poly(c)/n³);
- d=1: weight c w₂ s^(c−1), ratio n^−1(1−c²/n+O(poly(c)/n²));
- d=2: weight c w₃ s^(c−1)+binom(c,2) w₂² s^(c−2), ratio n^−2(1+O(poly(c)/n)).
Summing by `Σ(c)_r s^c/c!=s^r e^s` gives
`
P_n(u,v)/n! = e^s [
 1+(w₂−s²−s)/n
 +{s^4/2+2s³+s²−(s²+3s+1)w₂+w₃+w₂²/2}/n²
 +O(n^−3)].
`

**Uniformity.** On any fixed bounded complex parameter disk choose M≥1 bounding |a|,|b|. The absolute contribution at fixed L is at most (2M)^L/L!, since binom(n−1,L)(n−L)!/n!=(n−L)/(nL!). Thus L>n^(1/8) is smaller than every inverse power. For L≤n^(1/8) the ratio is bounded by 2n^−d/c! (including the displayed factorial), and the run weight absolute sum is at most 2^c M^(c+d) binom(c+d−1,d)≤(4M)^c(2M)^d. All d≥3 sum to O(n^−3) by the geometric and exponential series. Taylor remainders at d=0,1,2 are bounded by a fixed polynomial in L times n^−3, after the corresponding n^−d factor; the factorial c! makes their sum O(n^−3). Extending those finite small-L sums to infinity again has superpolynomially small tails. This justifies all expansions uniformly, including at complex zeroes of individual run weights (no division by s is used).

Set v=0. Then s=t−2, w₂=s²+2s+2, w₃=s³+3s²+3s. The result simplifies to
`P_n(t,0)/n! = e^(t−2)[1+t/n−(t−1)(t−2)/n²+O(n^−3)].`
The quotient P_n(qt,0)/P_n(q,0) yields the stated pgf. In particular W_n/NUD_n=e[1+1/n−1/n²+O(n^−3)] rather than just e. The archive's weighted-Poisson expectation now follows from uniform analytic control, avoiding the distributional-convergence/ unbounded-test-function gap.

## A sharp distributional correction and numerical echo

Let λ_n=E X_n(q)=q+q/n+3q(1−q)/n²+O(n^−3), and p_j(q)=e^−q q^j/j!. Taking logarithms of the uniform pgf expansion gives
`
log E[t^X] = λ_n(t−1)−(3/2)q²(t−1)²/n²+O(n^−3)
`
locally around 1; for global coefficient bounds use the exponentiated expansion (well-defined without choosing logarithms on a disk). Therefore
`
Pr(X_n(q)=j)−Pois(λ_n){j}
 = −(3/2)n^−2 p_j(q) [j(j−1)−2qj+q²] + r_(n,j),
 Σ_j |r_(n,j)|=O(n^−3).
`
Indeed on any circle of fixed radius R>1 the analytic remainder is uniformly O(n^−3), and Cauchy's coefficient estimate gives |r_(n,j)|≤C n^−3 R^−j. This also gives Var X_n(q)=λ_n−3q²/n²+O(n^−3). The remaining quadratic Poisson correction cannot be removed by only correcting the mean.

Consequently the exact leading TV distance from the mean-matched Poisson law is
`(3/4)n^−2 E|J(J−1)−2qJ+q²|+O(n^−3), J~Pois(q).`
For q=1, the polynomial j²−3j+1 is negative at j=1,2 only, with value −1. Its Poisson mean is zero. Hence its mean absolute value is 3/e. **TV = 9/(4e n²)+O(n^−3)**. This is an actual 9/4 constant (times e^−1) in the NUD succession information loss, a numerical echo of the user's 9/4 themes with a proof rather than a proposed cross-topic identity.
For q=2, the polynomial (j−1)(j−4) is negative only at j=2,3, both −2, giving mean absolute value (40/3)e^−2. **TV = 10/(e² n²)+O(n^−3)**. The q=2 weighted distribution is the agreeing shared-edge multiplicity for an H²-size-biased pair of Hamilton paths. This sharpens the earlier first-order Poisson(2+2/n) approximation.

## Exact archived-value audit

For v=0,t=2, only even runs survive with weight two. The exact all-order formula already in the archive is
`
g_k(m)=Σ_(c=1)^k 2^(c−1) binom(k−1,c−1) binom(m,c);
W_n=n!+Σ_(k≥1,2k<n) 2(n−2k)! g_k(n−2k).
`
Thus gₖ has degree k and leading coefficient 2^(k−1)/k!. The S89c cubic g₁₁ with huge negative constant is not valid; g₁₁(0)=0 and g₁₂(3)=289, not the fitted enormous number. No additional exponential bitmask computation is needed for W(28).

Both the even-run sum and independent integer ordered-block recurrence reproduce W25..27 exactly. New evaluations:
- W28 = 326590495563104995186392122792
- W29 = 9449576478081399045093544045430
- W30 = 282883481581459635542928077191984
- W31 = 8751865128207619956138818248673918
- W32 = 279533670722863290565839537179779128

The direct recurrence computes P_n(q,0) without exponential paths: B_1=1, B_l=(q−1)^(l−1)+(−1)^(l−1) for l≥2; E(0,0)=1, E(n,k)=Σ_l B_l E(n−l,k−1), and P_n=Σ_k k!E(n,k). Exact integer rows computed q=1,2,3,4 through n=110, and all 46,233 permutations n=1..8 independently enumerated, zero differences. As a numerical check (not the proof), n²[e^(2−q)P_n(q,0)/n!−1−q/n] at n=100 is approximately 0,−.04866,−2.28485,−6.81371, tending to 0,0,−2,−6 as the second-order formula predicts.

Three archive lenses: [two-variable OEIS transfer atlas](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/05-knowledge/results/oeis_transfer_atlas_20261014h.md) gives the exact weighted block mechanism; [even-run variance reconciliation](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/07-reflections/the-metagraph-variance-was-already-a-theorem.md) puts e in the correct second-moment measure; [Andrica seam-run generalized Euler](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/research/hardy-crypto-note-153-andrica-seam-runs-generalized-euler.md) similarly contracts actual adjacency blocks rather than independent samples. The peer's [Hamilton Walsh Gaussian law](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) controls a different random object; this Poisson law is for successive-label matches under a weighted permutation measure, not for independent random tournament H itself. Next: test a joint named-run vector under higher H moments, with a fully controlled analogue of the defect shells. No unrestricted Chan–Pak or other open-problem claim.
