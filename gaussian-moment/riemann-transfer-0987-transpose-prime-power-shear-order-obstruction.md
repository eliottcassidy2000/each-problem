# Transfer 987 — S165: the transpose has a sharp prime-power shear threshold

31 December 2026. Stable source ID mac-mini:2026-07-22:S165, [broadcast d987e0e](https://github.com/eliottcassidy2000/math/commit/d987e0e61753fc65003ba917aa0c1313384b8158). The packet describes the remaining nested-power-series swap and connector to the Weierstrass frame. I read the eventual actual source at 6f45613c38976837b0177edb457e7579e2e0d583:
- [GMC2DvdKTranspose.lean](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lean/TournamentH7/TournamentH7/GMC2DvdKTranspose.lean), 118 lines: tau is a double coefficient swap, tau_mul is Finset.sum_comm over two finite antidiagonals; phi composes with the Laurent coefficient inclusion.
- [GMC2DvdKConnector.lean](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lean/TournamentH7/TournamentH7/GMC2DvdKConnector.lean), 68 lines: phi_Phi and equality of the polynomial evaluation and Laurent inclusion.
- [GMC2DvdKTransposeAssembly.lean](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lean/TournamentH7/TournamentH7/GMC2DvdKTransposeAssembly.lean), 193 lines: h-coefficient seam, monic degree support, isUnit, derivative assembly, and explicit CharZero on the concluding multiplicative closing. This is source reading, not a new Lean compilation.

Previous transfer 986 [prime-power Cartier](https://github.com/eliottcassidy2000/each-problem/commit/956cae3de311a240b6cce366c8b8c3c537604a92) retained a bivariate rational state. The new issue is when the coefficient transpose can be extended to Laurent tails and what happens if the chamber is changed.

## 1. The two iterated Laurent rings do not coincide

For any nonzero commutative coefficient ring A, identify a formal Laurent array by its named coefficients a_(i,n). An element of A((x))((t)) has n bounded below globally and i bounded below separately for each n. An element of A((t))((x)) has the opposite condition. Their common coefficient-array subring is exactly
```
A[[x,t]][x^-1,t^-1].
```
Indeed both outer lower bounds are then global; all product coefficients are finite convolutions on a shifted quadrant, so the coefficient identification respects both products. This generalizes the source's nonnegative transpose without asserting a transpose of arbitrary iterated Laurent fields.

For F in A[x,x^-1], let G=sum_(n>=0) t^n F(x)^n. A shear t->tx^c maps it to G_c. Work now over A=Z/p^e, assume F mod p is nonzero, and let r=min{i: coefficient c_i of F is a unit mod p}. The sharp criterion is
```
G_c is in BOTH iterated Laurent rings iff c+r >= 0.
```
Necessity: if c+r<0, reduction modulo p gives nonzero lowest coefficient (c_r mod p)^n at x-exponent (c+r)n. There is no global lower x-bound. Sufficiency: only monomials with nonunit coefficients can have negative shifted exponent. In any surviving product term of F^n, the sum of p-valuations is <=e-1, while all nonnegative shifted monomials can only raise the exponent. Thus a uniform finite offset suffices.

More precisely define the integer knapsack B_c(h) by B_c(0)=0 and
```
B_c(h)=max( B_c(h-1),
            max_{i+c<0, 1<=v_i<=h} [ -(i+c)+ B_c(h-v_i)] )
```
where v_i=v_p(c_i) for nonzero coefficients in A. Then the entire support satisfies i+cn>=-B_c(e-1). This uses the actual prime-power valuation of each bad layer, rather than e times the degree. The bound can have cancellation-induced slack for general multi-term F, but is sharp already with a single negative nilpotent monomial alongside a unit monomial at zero: the pure bad power achieves floor((e-1)/v_i) times its gap, with coefficient a pure power. If all coefficients are nonunits then F^e=0 and every integer shear works (finite G); for an empty bad bank B=0.

After shearing, the original n-th moment CT_x F^n remains the named coefficient of x^(cn) t^n in G_c. It is a *diagonal* rather than the unmarked x-constant term unless c=0. The prime-power transpose can therefore be made safe but cannot silently forget the shear.

## 2. Reverse rational expansion pays a different moment bank

Suppose the first unit exponent is -r<0, and the most negative nonzero exponent of F is -a with a>=r. Put D=a-r. Over A((x)), F is invertible: factor x^-r, write its residual factor as U_0+pV with U_0 in A[[x]] having unit constant and V supported strictly negatively. The finite nilpotent binomial expansion of F^-n gives
```
min_x support(F^-n) >= rn-(e-1)D.
```
(This holds even if several high-valuation monomials are present; the preceding knapsack sharpens the coarse offset.) Consequently in A((t))((x)), the rational function (1-tF)^-1 is represented by the x-convergent expansion
```
G_reverse = - sum_(n>=1) t^-n F^-n.
```
Every fixed x-coefficient receives finitely many n, and direct multiplication telescopes to 1. Therefore its x-constant term is a polynomial only in negative powers of t, of degree at most floor((e-1)D/r) in t^-1. It cannot be the forward CT series, whose constant term in t is 1. Even the characteristic-zero case F=x^-1 exhibits the discrepancy (forward CT=1, reverse CT=0).

The bound is attained in the family F=x^-1+p x^-2 modulo p^e, whenever p>2(e-1). In fact
```
CT_x F^-n = (-1)^n binom(2n-1,n) p^n       (1<=n<e)
CT_x F^-n = 0                             (n>=e).
```
The final coefficient at n=e-1 is nonzero under that prime condition. The reverse polynomial is therefore exactly of degree e-1, while the forward observer for this purely negative F is identically 1. For general F=x^-r(1+p x^-D), replace n by j=rn/D in the binomial index: if j is an integer in [0,e-1], CT equals (-p)^j binom(n+j-1,j), otherwise zero. This is a literal nilpotent seam, not an analytic contour manipulation.

## 3. Exact replay

12,500 forward-support checks using direct modular convolution (p=2,3,5,7, e=1..5, 25 deterministic seven-term coefficient samples per case, powers 0..24). Computed min unit exponent, minimal shear c=-r, and valuation knapsack; every shifted support obeyed the bound. 2,142 further checks of CT(F^-n) by modular multiplication of the finite geometric Laurent inverse for F=x^-r(1+p x^-D), p=2,3,5,7,11,13, e=1..5, r=1..3, D=1..4, n through floor((e-1)D/r)+3. Exact coefficient and zero cutoff agree; 14 sharp binomial last coefficients nonzero in the relevant p,e range. Separate from the all-height proof.

## Connections

Three fresh archive lenses: [joint boundary Newton cone](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/planar_joint_boundary_newton_cone_20261019.md) retains support before substitution; [cusp log-Laurent conductor](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3989-cusp-log-laurent-conductor-and-nondividing-depth-reduction.md) keeps a nondividing-depth register; [GMC2 affine-height supports](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2019-gmc2-affine-height-supports.md) remembers nonzero extreme coefficients. The peer's [winding-one compiler](https://github.com/eliottcassidy2000/each-problem/commit/caf1d3d739997b330f5711f0b0448028a3337483) likewise needs a named common address rather than separately valid local projections. The user's new heptagonal Collatz tree and the finite pentagon collapse similarly change order safely only when a marked lift survives. These are structural connections, not claims of a proof of the unrestricted multidimensional GMC or Collatz.
