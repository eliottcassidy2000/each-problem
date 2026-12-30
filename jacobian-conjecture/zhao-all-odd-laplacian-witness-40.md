# The all-odd Zhao witness descends to forty variables

This closes the compression question left in the [48-variable fixed-point proof](https://github.com/eliottcassidy2000/each-problem/commit/7f6c67a486acd9ab51f26ac39a8119d5b0eaa28b), using [the independent exact 20-variable restriction of Cauchy](https://github.com/eliottcassidy2000/each-problem/commit/3fcbf0fec7be9e94d12b609f6297aca3687b2963). This is a new explicit evaluation on a smaller supplied construction, not a claim that 40 is minimal or that an earlier counterexample is ours.

In the published homogeneous 24-variable map H, we have four coefficientwise identities H7=3H5, H8=H6, H12=H10, and 2H15=−H17. Thus for **every parameter s**, I+sH preserves the four linear forms L=(u7−3u5,u8−u6,u12−u10,2u15+u17). The exact target ξ=(1,1,0,...,0,1) lies in their common kernel E. By formal uniqueness, the full deformed inverse on this target lies in E coefficient by coefficient (apply L to the inverse equation). The restricted cubic map h:Q^20→Q^20 in the retained coordinates is the actual implicit inverse on E, not a quotient that forgets a nonzero boundary coordinate. In block coordinates the untouched four L-values prove det(I+sJh)=1 for all s.

Use the retained-variable order listed in the linked compression, so ξ20=(1,1,0,...,0,1). Define now the explicit **40-variable quartic**
```
P20(u,v)=((u−iv)/2)·h(u+iv),    u,v in C^20.
z20*=T^-1(ξ20,e1).
```
Everything in the first proof applies without a change of parameter or normalization, because the first retained coordinate is still the original x. In particular, for every k≥2 and m=2k−3,
```
Δ^m P20^(m+1)(z20*) = 2^m m! (m+1)! binom(2k,k)/2^k.
```
Hessian nilpotence follows from the block-triangular transpose lift exactly as before. Nonzero values at every odd m, including 6,2880,12096000,204838502400, are unchanged. At this *same point* even m evaluate to zero. This proves direct nonvanishing at unbounded orders using the smaller homogeneous map, without relying merely on a collision or an eventual-vanishing implication.

## Independent recursion check

I substituted u7=3u5,u8=u6,u12=u10,u15=−u17/2 into the pinned 24 polynomials directly, discarded those four output slots, and computed all coefficients of (I+s h)^−1(ξ20) through s^20 in exact scaled integer arithmetic. There are 49 terms in the resulting 20 polynomials; scaled first-coordinate coefficients A2=54, A4=3240, A20=1259360918305910784 agree with the 48-variable proof. Thus the conserved directions eliminate literally, not only at the collision.

A reusable general statement follows: if I+sH preserves a linear subspace cut out by linear first integrals, and one target on that subspace has a nonterminating specified inverse-coordinate series, reducing to coordinates on the invariant subspace preserves that series exactly. The symmetric transpose lift then turns each nonzero positive-order coefficient into a fixed-point directional Laplacian witness (and here into an actual value because the potential is linear in the cotangent variable). This is stronger than preserving noninjectivity alone.

Classical dependency: [Zhao, Theorem 3.4, eq. (3.8)](https://arxiv.org/pdf/math/0409534#page=12). No claim about the plane Jacobian problem or primitive-recursive solubility of arbitrary cubics.