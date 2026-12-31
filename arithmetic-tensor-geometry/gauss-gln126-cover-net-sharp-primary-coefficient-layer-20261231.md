# GLn transfer 126: sharp primary coefficient layer for translated cover nets

31 December 2026. Pinned source constantterm/gln commit 9924a353b78b2920c20fdf585ae0e302d6206451. Read Challenge.lean §126 lines 7431–7456, which defines extCohomologyEquiv using extEquiv, no literal sorry in this small section. Previous §125 has explicit sorry declarations (including restriction-of-scalars properties and chg_bij); the absence of a literal sorry in this new definition does not verify its imports. Also read full AbcConjecture/Foundations/DiagonalArgument/Nets/Defs.lean and Nets/Size.lean, and the Indicators and Weights dependencies. No Lean compilation performed.

[Defs](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Nets/Defs.lean) defines HasCoverNet as a sum over bits on auxiliary ports at all translated sites, with a product over all sites and local factors. [Weights](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Weights.lean) is the Laurent monoid algebra over Z, exponent vector N -> finitely supported Z. Each actual Fac.ev is a signed monomial or zero. [Size](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Nets/Size.lean) treats size, weighted norm, and advice composition. These definitions support the following independent exact finite model theorem.

## Sharp coefficient divisibility for a periodic input

Let G=F_2^T be the physical site group, H<=G a subgroup of dimension l, and let input x be H-invariant under translation (include all advice ports in x if present). Write the integer Laurent-polynomial cover net output as Z(x)=sum_e z_e X^e with finite-support integer exponent vectors e. Then
```
2^max(0,l-v(e)) divides z_e,
v(e)=min_(i:e_i nonzero) v_2(e_i), v(0)=infinity.
```
This bound is optimal even for one auxiliary bit per site and one valuation factor per involved Laurent variable. In particular for e of odd content the coefficient is divisible by the full |H|, and in characteristic two only exponents divisible by |H| can survive. Advice must share H-invariance for this conclusion; a one-point marker can destroy it.

**Proof.** H acts on auxiliary assignments u by translation. The weight of an assignment is unchanged under this action because the input is H-invariant and the product is over every site with the same offset rules. If K<=H stabilizes u and dim K=k, every local factor bank is K-periodic; therefore its weight is zero or a signed monomial whose every exponent is divisible by |K|=2^k. Summing over that H-orbit multiplies the weight by 2^(l-k). A contribution to exponent e requires k<=v(e), hence the stated divisibility for each orbit and its sum. This is a mark-sensitive coefficient restriction, not just a bound on total mass.

To see optimality for arbitrary nonzero e with v(e)<l, take G=H, one independent auxiliary bit at every site, and assign local weight 1 if the bit is zero, X^(e/2^v(e)) if it is one. Products of Fac entries realize the latter monomial by one valuation factor per nonzero coordinate (all triggered by that bit). The output is (1+X^(e/2^v(e)))^(2^l). Its coefficient at e is binom(2^l,2^v(e)), with exact valuation l-v(e): use binom(2^l,j)=(2^l/j)binom(2^l-1,j-1) and the second factor odd by Lucas. For v(e)>=l, choose the local monomial X^(e/2^l), so its top coefficient is one. The zero vector has a constant-one net. Thus for each exponent the claimed universal valuation is the largest possible.

## Exact subgroup detector and quotient Frobenius

For each K<=H, let F(K) be the sum of weights over all K-fixed auxiliary assignments. The K-fixed assignments identify exactly with auxiliary assignments on G/K. With all offsets projected to this quotient and the physical input descended there, let w_q(v) be the product of original local factors on the quotient sites. Then
```
F(K) = sum_(v on G/K) w_q(v)^(|K|).
```
This is a termwise power sum, not the |K|-th power of the quotient partition function over Z. If E(K) is sum over assignments whose stabilizer in H equals K, then F(K)=sum_(L>=K)E(L); the subspace-lattice Möbius inversion gives E(K)=sum_(L>=K) μ(K,L)F(L), with μ=(-1)^r 2^(r(r-1)/2), r=dim L−dim K. Each E(K) is divisible coefficientwise by |H/K|, by the same orbit sum. Modulo 2^a only K with codimension less than a in H can contribute to Z=sum_K E(K). Modulo 2 only K=H contributes, and then Frobenius identifies
```
Z(x) mod 2 = (quotient cover net on G/H)^(|H|) mod 2.
```
Over higher primary precision the marked stabilizers may be needed rather than replacing this power sum by the power of its sum. This is an exact congruence and a finite subgroup formula, not an assertion that the quotient uses the same valuation table after the exponent scaling.

A useful negative read: any target partition polynomial with a coefficient of odd value at a primitive exponent cannot be supplied by a cover net on a periodically marked input unless the joint input/advice stabilizer is trivial. It is a symmetry obstruction to that representation, not a lower bound on arbitrary chosen advice length, nor a proof of an arithmetic-tensor conjecture.

## Replay and archived lenses

720 translated random monomial-table models, T=1..3 and every standard coordinate subgroup dimension, were enumerated over all auxiliary assignments (including zero weights and negative exponents). 1,203 output coefficients satisfied the valuation bound and 1,305 nonzero stabilizer/exponent bins satisfied the exact orbit-size divisibility. All 8,202 binomial coefficients in the rows of order 2^l, l=1..12, matched the claimed sharp valuation (including endpoints).

Three archived concepts:
- [Marked augmentation layers](https://github.com/eliottcassidy2000/math/blob/7ea33f3ad9dc2ebec6e794d7db51b4050fa0d172/research/grassmann_circuit_radical_filtration_restores_fixed_return_count_20261214.md) retain orbit sizes through subgroup inversion. Here the physical Laurent exponent sets a lower bound on how much stabilizer can survive.
- [Dyadic Walsh cell completion](https://github.com/eliottcassidy2000/math/blob/bb285697e38ee7320f9cad286a6b9a0504907d49/research/weil-balanced-deletion-sharp-liminf-and-dyadic-walsh-cell.md) similarly keeps the actual marked cell rather than using average occupancy.
- [Prime-power ghosts and oriented aliquot flags](https://github.com/eliottcassidy2000/math/blob/681badb517db09eae861b49cfc6ca892da12f7/research/beal-octal-prime-power-ghosts-and-aliquot-monodromy.md) distinguish higher precision from the unmarked rational report.
The peer's [one-negative-step moment ideal](https://github.com/eliottcassidy2000/each-problem/commit/341dee1b74b9eb8be5970c304ce719385c4edc78) also separates a whole Laurent polynomial from its invisible characteristic-p ghost, while the [primary middle-layer law](https://github.com/eliottcassidy2000/each-problem/commit/f00dddc2b2eff4e4a1a3ea5af0e92dfb058f79a1) explains why a lone middle mark can survive even if other layers pair off. No global GLn challenge is closed by these finite checks.
