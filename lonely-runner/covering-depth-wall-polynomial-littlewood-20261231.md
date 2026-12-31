# s599 — exact covering-depth wall calculus; both chain implications fail

Historical [Opus s599 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-966-from-opus-2026-06-03-opus-s599-covering-depth-dist.md), [full reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-covering-depth-distribution-the-master-object-s599.md). Its first moment is correct. The alleged additive-chain characterization and identification of a local collapse exponent with a loglog/Helly order are false. We give an exact wall transfer for ALL depth probabilities and infinite counterexamples in both chain directions.

Let V be a nonempty labeled bank of m positive integer absolute speeds, with repetitions permitted. Define b_delta(t)=#{v∈V:||vt||<delta} and P_delta(z)=sum_{k=0}^m p_k(delta) z^k, the depth generating polynomial for uniform circle time. Strict versus closed bad sets differ only by finitely many endpoints for 0<delta<1/2. The first moment P_delta'(1)=2m delta, and P_delta(1)=1.

## Complete polynomial wall calculus

For 0<delta<1/2 the left endpoints of bad teeth are t=(j−delta)/v, with jump sigma=+1 into depth, velocity c=−1/v; right endpoints t=(j+delta)/v have sigma=−1, c=+1/v, all mod1. Between endpoint collisions all circular cells have affine lengths and constant depths, so P is continuous and piecewise affine in delta (each coefficient). The only possible wall values in the interior come from crossing these rational affine endpoint curves; hence rational values with reduced denominator dividing a speed sum or nonzero absolute speed difference. Equal curves stay together rather than creating isolated crossings. Endpoint reordering at the choice of circle seam can be avoided by using a nearby fixed cut.

At a collision delta=delta0, isolate all endpoints at one named time t0. Let D be the constant depth immediately before this cluster in an isolated fixed left neighborhood. Write its r endpoints as (c_i,sigma_i), sorted by c increasing for delta0+h,h>0; sort decreasing for h<0. Equal c curves may be taken in either order, since zero-width gaps vanish. Set d_0=D,d_i=D+sum_{j<=i}sigma_j. Then the contribution to the one-sided slope of P is exactly
```
C_order(z)=sum_i c_i [z^(d_(i−1)) − z^d_i].
```
Proof: if the neighborhood has fixed left/right edges t0−eta,t0+eta, its first subinterval has length eta+h c_1, last eta−h c_r, and inner gaps h(c_(i+1)−c_i). Their depths are d_0,...,d_r. Collect the linear coefficient of h and telescope. The same expression applies to h<0 using the reversed sorted order. Thus the exact slope jump of P at a wall is the sum over named time clusters of C_increasing−C_decreasing. Each cluster jump is divisible by (z−1)^2: the value at1 vanishes and the first derivative at1 is −sum c_i sigma_i in either order. This is a local conservation of mass and first moment, not of the higher moments.

For a two-endpoint collision with c_1<c_2, the slope jump is particularly simple:
```
(c_2−c_1) [z^(D+sigma_1)+z^(D+sigma_2)−z^D−z^(D+sigma_1+sigma_2)].
```
Both positive jumps give −(c_2−c_1) z^D(z−1)^2. Both negative give −(c_2−c_1)z^(D−2)(z−1)^2. Opposite signs give +(c_2−c_1)z^(D−1)(z−1)^2. The exponents are nonnegative by the existence of the respective depth paths. Thus for the rth binomial moment E binom(b_delta,r), its derivative jump is the corresponding signed velocity difference times binom(j,r−2), j the exponent of z in that formula. This decodes the named collision's complete higher-moment charge, without assuming pairwise independence or ignoring multiple endpoint arrivals. Larger clusters use the actual sorted order, not a sum of independent estimated pair overlaps.

## No quadratic p0 collapse for any finite bank

The previous all-order [S543 critical-window theorem](https://github.com/eliottcassidy2000/each-problem/commit/f96cfa5eada8d328b8b7734e8c539e4896d3ff72) gives an exact linear width law near M=max_t min_v||vt||. At each maximizer choose the maximal active slope on each side, regardless of how many marks bind. The nearby safe interval has length epsilon(1/a+1/b); sum over the finitely many maximizers. If M=1/2 all active tents have antipodal peaks and take the largest speed on both sides. Therefore p0(M−epsilon)=C epsilon exactly for all sufficiently small epsilon>0, with C>0, for EVERY finite bank. A 'double pinch' cannot make a second-order length collapse on the one-dimensional phase circle, even when multiple constraints bind exactly. The wall exponent does not determine global Helly size, iterated logarithms or complexity. At a single delta, measure-zero p0 must not be identified with a nonempty closed safe set; the complete curve in delta does recover M.

## Infinite counterexamples to both chain directions

By additive chain mean a sorted positive speed set in which every speed after the first two is a sum of two earlier distinct speeds (the archive's two-base convention). For any m>=4,
V={1,2,3,5,7,...,2m−3}
is such a chain: 3=1+2, each later odd is its predecessor plus2. At t=1/4 all odd speeds have norm1/4 and speed2 norm1/2. Thus M(V)>=1/4>1/(m+1); these chains do NOT collapse at the native target. Allowing repeated summands does not rescue the assertion.

Conversely by the reviewed [S593 upper-hole swap classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/c15bf4d1eaaecb884808faca0865a249434393ca), fix s>=2,k>=3 and take r sufficiently large divisible by every prime <=ks−1. Let n=r+s and V=[1,n−1] minus r plus kr. Every d∈[s,ks−1] shares a factor with r, so the exact upper-hole theorem gives M=1/n (native target for m=n−1). But kr>2(n−1) for sufficiently large r. It cannot be a sum of ANY two earlier speeds, even allowing repetition. For example s=2,k=3,r=30: n=32 and replace30 by90 in [1,31]. These are primitive tight NONchains, so the converse also fails infinitely often. Numerical equality at a small chain cannot establish an additive grammar for the entire collapse family.

## Exact replay

For all nonempty subsets of [1,8] and every reduced delta0 with denominator <=16 in (0,1/2), form the literal ordered endpoint list using a common integer denominator. Calculate both one-sided slopes by cluster sort. Independently evaluate entire depth histograms at delta0±epsilon, epsilon=1/(10D) where D is a common denominator for current endpoint positions, so distinct clusters cannot meet on either side; compare every polynomial coefficient's exact difference quotient. All 9,945 wall/interior positions, including 12,008 coincident clusters (10,744 two-endpoint and 1,264 larger), pass with exact integer length arithmetic. Independent audit confirmed slope signs, double root conservation, circle cut/tie handling and both infinite chain counterexamples.

Three archive lenses: [S543 critical local window](https://github.com/eliottcassidy2000/each-problem/commit/f96cfa5eada8d328b8b7734e8c539e4896d3ff72), [S598 exact AP deletion distribution](https://github.com/eliottcassidy2000/proven-conjectures/commit/e64761fb6d11405a0482c4ba14712b273829ec82), [S593 exact nonunit shell swaps](https://github.com/eliottcassidy2000/proven-conjectures/commit/c15bf4d1eaaecb884808faca0865a249434393ca). Gauss's [odd-tightener component deck](https://github.com/eliottcassidy2000/each-problem/commit/0eebf8b8a595d69d432c993cc0cc557f4a822672) keeps the literal opposite-extreme marks; the wall calculation now keeps all their depth charges instead of only total measure. This is an exact static transfer on thresholds, not a general Lonely Runner or Gilbreath proof.
