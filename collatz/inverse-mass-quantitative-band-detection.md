# Plasma inverse mass: quantitative detection on a prescribed frequency band

2026-12-25. Conditional on [Plasma's inverse-mass decomposition](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/inverse_mass.tex#L474) and the [marked Fourier representation](https://github.com/eliottcassidy2000/each-problem/commit/c1a2f77da6ce709be7d2f56ee1423153c7a90206). Any nondegenerate compact band I=[a,b] has width w=b-a and endpoint bound T=max(|a|,|b|).

## Escape: an explicit finite bank, without knowing which component or its mass

For an escaping component C the prior representation expresses the sum of its marked level coefficients, up to a common unit phase, as F(t)=integral exp(ity) dmu_C(y). Here mu_C is positive, of mass A=kappa d_C>0, and centered in [-L/2,L/2], with L=log(1/D_*); centering only multiplies F by a unit phase on the real axis. In particular D_1(t)>=|F(t)| by triangle inequality. For any integer m>=1 with m+1>=eLT, the same equally spaced bank t_j=a+jw/m, j=0,...,m, works for every escaping component:
```
max_j D_1(t_j) >= A / (2 (2eT/w)^m).
```
If zero is in the bank, simply read A there. Otherwise interpolate F at the m+1 nodes and evaluate at zero. The absolute sum of the Lagrange weights is at most
```
(Tm/w)^m sum_{j=0}^m 1/(j!(m-j)!) <= (2eT/w)^m.
```
On the convex hull of the nodes and zero, |F^(m+1)|<=A(L/2)^(m+1). The divided-difference remainder, in its integral form which applies to a complex-valued F, is at most A(TL/2)^(m+1)/(m+1)! <= A/2. Equivalently the bound follows by interpolating the real part of the centered F, which equals A at zero. The stated choice depends only on the support bound and band, not on the component. The lower bound concerns the renormalized p=1 observer; for p>1 the level summation need not preserve the constant.

## Cycles: quantitative scarcity of almost-blind frequencies, not a universal finite bank

For an additional cyclic component take a nonzero class W from the prior half-plane representation, with W(0) nonzero. Choose R>T and y in (0,R) with |W(iy)|>=h>0, possible by continuity at zero. Let M be any upper bound for |W| on the closed upper half-disk of radius R. Let omega be its harmonic measure at iy; its density k(t) on the open diameter is continuous and strictly positive. Set k_I=min over I of k(t). Then for 0<eta<M:
```
|{t in I : D_p(t)<=eta}| <= log(M/h)/(k_I log(M/eta)).
```
Indeed D_p dominates |W|. The nonnegative function log(M/|W|) has boundary integral against omega at most log(M/h), by the submean inequality for log|W| and Fatou after conformally mapping the disk. The harmonic density is explicit: map z to q(z)=((R+z)/(R-z))^2 in the upper half-plane. On the diameter k(t)=q'(t) Im(q(iy))/(pi |q(t)-q(iy)|^2). Dropping the semicircular arc costs no sign, and restricting to the sublevel set gives the bound. The constants depend on the component through the interior anchor and the source bound. Neither this inequality nor the prior qualitative uniqueness implies a predetermined finite bank for cycles. In the abstract one-sided positive-measure class, for any finite set of nonzero frequencies t_j, convolve the probabilities (delta_0+delta_(pi/|t_j|))/2. Their product transform equals one at zero and vanishes at every t_j. This is only an obstruction to the generic analytic method, not a realizable class for an actual extra Collatz cycle.

Archive lenses: the [rooted cycle profiles](https://github.com/eliottcassidy2000/math/commit/61c192dcba4faa29e71addd5cd5c8ae324bc229a) suggest separating the marked level from the aggregate before optimism about a small bank; the [degree-dependent detection depth](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) motivates pricing this bank explicitly by LT; the [rhombic covering optimization](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9) distinguishes a covering radius from a convenient sampling design, and here the equally spaced bank is an upper budget, not a minimax choice.

Both extensions are conditional comparisons. No escaping component or new cycle is asserted to exist, and no numerical certificate of Collatz convergence is obtained.
