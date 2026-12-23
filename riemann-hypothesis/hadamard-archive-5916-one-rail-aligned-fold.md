# One aligned clock replaces the two-clock RH fold: one outgoing prime family

Source: [S5916 compact 4–5 fold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_four_five_compact_filter_20261208/README.md). The source used two independent scales to neutralize all aliases. The base comparison already contains the correct response to an aligned alias; it is only a radial cost. This yields an explicit single-clock filter for every fixed λ>1, with one family of outgoing knots instead of 2N−1, and no Diophantine approximation or unknown zero spacing.

Let F(X)=A(X)/X² as before, r=λ^-1/2, and
```
V_N(X)=Σ_{j=0}^{N−1} λ^(j/2)[F(λ^(j+1)X)−F(λ^jX)]/N.
```
On RH let C=Σ_ρ |ρ|^-2<.046192. Then eventual V_N(X)>0 holds whenever
```
N > 2r C / [(2/3−C)(1−r)].
```
Conversely eventual nonnegativity of V_N at even just its one outgoing knot family for any fixed λ>1 and integer N≥1 implies RH.

Proof. Multiply by √X. Its critical-line explicit formula has bias (2/3)(1−r) and paired zero coefficients (1−r z)K_N(z)/(ρ(ρ+1)), where z=exp(iγ logλ), K_N(z)=(1+z+...+z^(N−1))/N. On |z|=1, using (1−z)K_N(z)=(1−z^N)/N gives
```
|(1−r z)K_N(z)|≤(1−r)+2r/N.
```
The exact alias z=1 costs only 1−r, not 1+r. The zero series is absolutely summable and the finite average remainder tends to zero as X→∞. This proves the stated explicit condition (replace C by its upper enclosure for a certified integer N). As N grows the alias contribution need not vanish, but its worst cost C(1−r) is much smaller than the bias.

For a hypothetical zero to the right of 1/2, the multiplier K_N(λ^(s−1/2)) has no zero there, since roots of K_N lie on the unit circle. The original base dilation multiplier is likewise nonzero in 1/2<Re s<1. The same Landau argument as S5916 therefore proves the converse from eventual sign. No new pole-removal assumption is needed.

After multiplying by positive N X², the physical read has coefficients
```
A(X): -1;
A(λ^j X), 1≤j<N: λ^(-3j/2)(r−1);
A(λ^N X): λ^(-3N/2)r.
```
The last coefficient is positive and all others negative. Thus only X=p/λ^N is an upward prime knot, regardless of collisions (even a collision is in the listed family). Between consecutive outgoing knots the physical read is concave; checking those knots is sufficient and necessary for eventual sign. This is a literal single outer boundary, not a generic sampling approximation.

## Sharp one-boundary coefficient optimization

Allow any nonnegative weights w_j with sum1, w_(N−1)>0, in place of 1/N. The interior coefficient at j is λ^(-3j/2)(r w_(j−1)−w_j). Hence exactly the inequalities w_j≥r w_(j−1) force every interior A coefficient to be nonpositive. At the spectral level (1−r z)W(z) has all coefficients nonnegative except −r w_(N−1)z^N. Its elementary triangle budget is exactly (1−r)+2r w_(N−1) (an upper bound for the norm, not an assertion it is attained on the circle).

Within nondecreasing weights, all roots of W are at |z|≤1: multiply by 1−z and compare the final term with the sum of earlier nonnegative coefficients for |z|>1. The optimal triangle budget inside this class is uniform w_j=1/N, because w_(N−1)≥1/N. Without monotonicity but with the one-boundary constraints, the smallest final coefficient is
```
w_(N−1) ≥ r^(N−1)(1−r)/(1−r^N),
```
with equality precisely w_j∝r^j. Indeed every earlier coefficient is at most r^(j−N+1)w_(N−1); sum. The optimum actually collapses to the single long dilation:
V_w(X)=(1−r)/(1−r^N)[F(λ^N X)−F(X)].
Its nontrivial filter zeros lie at Re s=1, again outside the open critical strip. Thus the two endpoints are optimal for this triangle tariff, whereas uniform weights retain interior information and have zeros exactly on the critical line. They are different structural choices, not two claimed independent proofs.

At λ→1 the sufficient uniform reading budget N has limsup N logλ≤4C/(2/3−C)≈.298. For λ=(10/9)^2,(100/99)^2,(1000/999)^2 the following exact certified sufficient budgets are respectively 2,15,149, using C≤.046192. Benefit: the number of prime-knot families is one even as the number of scales grows.

## Exact rational knot comparisons even for nonsquare rational dilation

For positive rational λ and rational X=p/λ^N, the coefficients of the normalized weighted sum of A are in the real quadratic field Q(√λ). Clearing rational denominators gives a comparison log R+√λ log S against zero, with R,S positive rational products of primes (integer exponents after clearing). If λ is a rational square, combine into one rational prime-power comparison. Otherwise equality holds iff R=S=1, by Gelfond–Schneider applied to S^(-√λ) if S≠1. Consequently rational interval bounds on the logarithms decide every nonequality, and prime-exponent vectors decide equality exactly. This is a discrete decision method for each knot, not a proof of the universal sign. The record count is still infinite.

Three historical roots: S5914's radial/angular two-leg chord, S5915 signed Möbius cancellation rather than discarding the cube, and S5916 outgoing-boundary gluing. Cauchy S212's sole-exit apex and KPS S22's retained vs erased register are structural analogues; the proof uses actual physical prime-area coefficients and does not rely on an identification with tournaments.

```js
const C=46192n,d=1000000n;
for(let k of [10n,100n,1000n]){
 // r=(k-1)/k. N > 6(k-1) C / (2d-3C)
 let N=6n*(k-1n)*C/(2n*d-3n*C)+1n;
 if(N*(2n*d-3n*C)<=6n*(k-1n)*C)throw Error('budget');
 console.log(String(k),String(N));
}
```
The entire theorem is conditional RH in the sign-producing direction and uses Landau in the converse. No unconditionally positive all-knot bank is asserted.
