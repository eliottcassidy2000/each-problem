# KPS S254 — all-height zero-free five-carrier theorem, sixth-carrier defect test

[Archived hypothesis](https://github.com/eliottcassidy2000/math/blob/76e98490bc4356041e661e706b5c7e61f56512ef/agents/broadcast/MSG-1346-from-kind-pasteur-2026-06-27-kind-pasteur-s254-lrc14-lon.md) distinguishes a favorable small apex polynomial from a generally nonzero-free residual block. We turn the first part into a theorem for arbitrary sets of at most five distinct speeds, and give a condition for six with an exact bounded audit. This is not a zero-free proof for the full two-block partition function.

Let r distinct positive integer speeds v_i, danger arcs D_i={t:||v_i t||<1/14}, M=Σ1_Di, c_j=E binom(M,j), c_0=1. Write Xi(λ)=E(1−λ)^M=Σ(−λ)^j c_j. Then c1=r/7. For ALL r≤5, Xi has no zero in |λ|≤1. For r=6 the same holds whenever c3−c2<1/63. In particular every subset of size at most six in 1..20 is zero-free; no numerical root solver is needed.

## Primitive pair fence

For distinct speeds, reduce their ratio to a:b, coprime 1≤a<b. The exact centered B2 covariance formula is
```
Pr(D_a∩D_b)=1/49 + [B2({(a−b)/14})−B2({(a+b)/14})]/(ab).
```
From the B2 range 1/4, for ab≥10 this is ≤1/49+1/40<1/21. The remaining primitive ratios 1:2,…,1:9 and 2:3 have intersections respectively 1/(7b) and 1/21. Consequently every pair contributes ≤1/14; all except the ratio2:1 contribute ≤1/21. Doubling pairs are edges of disjoint increasing chains, at most r−1. In particular at r6, c2≤5/14+10/21=5/6<6/7. For r≤5 the cruder c2≤binom(r,2)/14≤c1 suffices.

The identity (j+1)c_(j+1)≤(r−j)c_j follows pointwise from binomial coefficients. For r≤5 this gives nonincreasing c_j for j≥2; for r6 it gives nonincrease for j≥3. Thus for r≤5 the entire coefficient sequence decreases (nonstrict suffices) with c0>c1.

## Unit-disk certificate and sixth-runner defect

Put P(z)=Xi(−z)=Σ c_j z^j. Let d_j=c_(j−1)−c_j for j=1..r, d_(r+1)=c_r. Then
```
(1−z)P(z)=c0−Σ d_j z^j,
Re((1−e^(iθ))P(e^(iθ)))=Σ d_j(1−cos(jθ)).
```
For r≤5 all d_j≥0 and d1>0, so real part is strictly positive on the unit circle except at z=1; the minimum principle for harmonic functions gives strict positivity in the open disk. At z=1 P(1)>0. Hence the closed disk contains no Xi zero.

For r6 only d3 can be negative. Let δ=max(0,c3−c2). Use 1−cos3θ≤9(1−cosθ) and d1=1/7. If δ<1/63, the same positivity estimate works with coefficient 1/7−9δ>0. This is a robust criterion that tolerates nonmonotone factorial moments. Unlike the five-runner result, we have not proved this defect bound for arbitrary six speeds.

## Exact finite test

All combinations of r=1..6 speeds from 1..20, D=3259095840, 405 exact cells. Schur recursion on the reciprocal polynomial of Xi confirms every strict unit-disk exclusion. Independent sixth-order coefficient check: 11 of the 38,760 six-speed rows have c3≥c2, so simple Eneström monotonicity FAILS there; maximum excess c3−c2 is 21364512/3259095840<1/63, at speeds [1,3,4,5,7,11]. Thus the robust harmonic proof certifies all six-speed rows as well.

```json
[{"r":1,"rows":20,"schurFailures":0},{"r":2,"rows":190,"schurFailures":0},{"r":3,"rows":1140,"schurFailures":0},{"r":4,"rows":4845,"schurFailures":0},{"r":5,"rows":15504,"schurFailures":0},{"r":6,"rows":38760,"schurFailures":0}]
```
Max c3/c2 at [1,5,7,8,9,11], ratio 974755860/957573552. Exact phase replay: cuts t=(14j±1)/(14v), evaluate midpoint with integer D, accumulate q_k=D Pr(M=k). c_j=(Σ_k binom(k,j)q_k)/D. Schur test for reverse polynomial f with leading coefficient L and constant C: require |C|<|L| and recurse on (L f(z)−C z^deg(f) f(1/z))/z, dividing out common integer gcd. This tests roots of the reciprocal inside the unit disk, equivalently Xi zeros outside.

This theorem keeps the *actual pair ratios and literal phases* as requested. A comonotone synthetic distribution can violate it because distinct speeds are a crucial premise. Residual blocks have at least seven speeds and c1≥1, so this argument says nothing about their zero-free region or the scaled two-block Asano contraction. Positive measure for r≤6 was already trivial by the union bound; the genuinely new conclusion is the complex zero-free neighborhood in the five-speed case and a sixth-order defect criterion.
