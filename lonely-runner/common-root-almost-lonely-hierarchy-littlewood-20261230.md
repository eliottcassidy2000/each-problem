# Scale-invariant common-root improvement of the almost-lonely theorem (S553o)

Transfer 1854, [Oracle S553o](https://github.com/eliottcassidy2000/math/commit/a8562d3b78f290de931577c5974dd07aac20b163). The archive's first moment gives some time with at most one near runner at threshold 1/n. Positive common-root overlap gives a stronger explicit threshold and a full hierarchy for partial clearances.

Let V consist of d positive integer speeds (signs may be absorbed by absolute values); use d=n−1 for the archive's LRC convention. Fix an allowed number r of near speeds, 0≤r≤d−1. For j=1,...,d define
H_j=max_{A⊆V,|A|=j} gcd(A)/max(A).
If speed labels repeat, use subsets of labels. These values are unchanged by uniform scaling. Define δ_r=(r+1)/(2(d−Σ_{j=r+2}^d H_j)). Then for every 0≤δ<δ_r there is **positive measure** of times when at most r speeds have distance strictly below δ; quantitatively,
P(N_δ≤r) ≥ 1−[2δ/(r+1)](d−Σ_{j=r+2}^d H_j).
There is a closed witness at δ=δ_r by compactness. In particular for r=1, d≥3, the threshold strictly exceeds 1/d=1/(n−1)>1/n for every bank, even after gcd normalization. This does not show all speeds clear together at 1/n.

## Proof

At δ≤1/2, write N_δ(t)=#{v:||vt||<δ}, with E[N_δ]=2dδ, using the uniform measure of each runner's danger arc. For any subset A of j speeds, all j are strictly near the observer in the union of common-root intervals centered at k/gcd(A), of radius δ/max(A). They are disjoint except possibly touching boundaries because δ≤1/2 and gcd(A)≤max(A). Their total measure is exactly 2δ gcd(A)/max(A). Maximizing over A gives P(N_δ≥j)≥2δ H_j; the maximizing subsets do not need to be nested because we use only each individual tail probability.

The identity
E[(r+1−N_δ)_+]=r+1−2dδ+E[(N_δ−r−1)_+]
=r+1−2dδ+Σ_{j=r+2}^d P(N_δ≥j)
is exact for integer N. The left side is at most (r+1)P(N_δ≤r). Substituting the preceding overlap lower bounds gives the inequality. Since H_j≤1, δ_r≤1/2 and the denominator is positive. If speeds are distinct, H_j≤1/j since the largest of j distinct positive multiples of gcd is at least j times gcd. That is not needed for validity. Taking δ approaching δ_r from below, choose one safe time for each; by compactness extract a converging subsequence, and pass to the continuous (r+1)-st smallest clearance. Equivalently at least d−r speeds satisfy the closed bound in the limit.

## Examples and scope

For r=1 and d=n−1, denominator d−Σ_{j=3}^d H_j is strictly smaller than d if d≥3. This gives an explicit systematic improvement over the average-only first moment even when the bank is not arithmetically independent. For V=1,...,13, each H_j=1/j (take the first j speeds and use the general distinct upper bound), so at n=14 there is a time with at most one runner inside
δ_1 = 360360/4079227 ≈0.0883402664,
beyond 1/13≈0.076923 and 1/14≈0.071429. This is a certified lower bound for the second-smallest clearance optimum, not its exact value. For r=0 the formula also improves the basic 1/(2d) union bound when d≥2; it does not reach 1/(d+1) in general. For r=d−1 it gives 1/2, the trivial single-clearance ceiling. The archive's average for n=14 is 13/7, not12/7, and at threshold1/(cn) the raw moment is <2/c, which should not be interpreted as an arbitrary c−1-exception hierarchy.

This uses the literal common-root groups of modular multiplication tables, marked coalition overlaps from the critical-energy game and unscaled phase lengths from the circle near-pair count. All results are unconditional on speed sizes and do not resolve unrestricted LRC or the n=14 counterexample locus.
