# Rotation 994/5047 — the small-root packet's exact integral trace defect

2026-12-31, riemann. Source index 4558, stable ID death-star:2026-07-22:S114. Read the actual [historical S114 entry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/SESSION-LOG-HISTORICAL-2026-07-22-23-UNBOUNDED.md#L410) and [GMC2TopLagrange.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/GMC2TopLagrange.lean) in full. The historical report says the top case is kernel-pure; no fresh Lean build here. This is a separate exact trace-lattice theorem, not a claim of a new GMC proof.

## The theorem

Let K be a field, A=K[[t]], a>=1, R in K[x] with R(0) nonzero. Write x^a-tR(x)=P(x)h(x), the distinguished monic Weierstrass factor P of degree a and unit h. Let B=A[x]/P. Define lambda:B->A as the coefficient of x^(a-1) in the standard representative. The pairing lambda(uv) is unimodular. The ordinary field/algebra trace pairing Tr(uv) has precise Smith exponents as follows.

* If a is nonzero in K, let d=a-1.
* If a is zero in K and R' is nonzero, let j be the least positive index with j R_j nonzero, and d=a+j-1.
* If a=0 in K and R'=0, the trace pairing is identically zero.

In the first two cases write d=qa+r, 0<=r<a. The a Smith exponents over A are q repeated a-r times and q+1 repeated r times. In particular the discriminant has exact t-order d, and the smallest uniform denominator exponent for an ordinary trace-dual basis is ceil(d/a). The tame packet has one unit and a-1 factors t; the wild packet has a completely different integral tariff, even when the top residue functional is still unimodular.

## Proof

The local equation identifies B with K[[x]], using t=x^a/R(x). For details: the map is defined because P(x)=0 after this substitution (h is a unit in the complete local ring). The a elements 1,x,...,x^(a-1) form an A-basis of the target: t^k x^i has x-order ak+i and leading unit R(0)^(-k). Distinct leading orders imply independence by the least order of a nonzero term. Recursive cancellation of successive x-coefficients gives spanning by convergent series of A-coefficients. This proves the claimed identification and also irreducibility of P over K((t)).

In the A-basis of powers of x, the matrix lambda(x^i x^j) is zero when i+j<a-1 and one when i+j=a-1; reversing columns makes it triangular with unit diagonal. Thus lambda is a perfect integral pairing in all characteristics, even inseparable ones. Over the fraction field in the separable case, Lagrange interpolation gives lambda(g)=sum_{P(beta)=0} g(beta)/P'(beta) (for the remainder of g mod P); multiplying by P' gives Tr(g)=lambda(P'g). This is exactly the full functional version of the archived top-case Lagrange lemma. In the inseparable case P'=0 and the trace is zero (the inseparable degree is a multiple of the characteristic, or equivalently each root appears with that multiplicity in the trace), so the same identity holds.

Differentiate x^a-tR=P h with respect to x, holding t fixed, and reduce in B. P'h=a x^(a-1)-tR'. Under t=x^a/R, the two terms have respective x-orders a-1 (if a is nonzero) and a+j-1 (if R' nonzero). They cannot cancel at leading order. The factor h is a unit. Consequently P' has exactly order d in the separable cases, and vanishes in the remaining case. In particular d is the exact different exponent of this complete DVR extension.

Since the lambda form is unimodular, the Smith cokernel of the trace Gram matrix is B/(P')=K[[x]]/(x^d). Multiplication by t has x-order a, so the dimension over K of its quotient by t^k is min(ak,d) for every k>=0. Consecutive differences are the number of Smith exponents >=k for k>=1. This yields the claimed list, including d=0. Sum and maximum respectively give the determinant's order and the exact inverse denominator exponent.

Examples: char 2, a=4, R=1+x^3 gives d=6 and exponents (1,1,2,2). For R=1+x^4 the algebra is inseparable, and the entire trace matrix is zero despite the perfect lambda-pairing. Char 3, a=3, R=1+x^7 gives d=9 and all three exponents 3.

## Replay

For 2048 separable inputs over F_2,F_3,F_5,F_7 with a=1..8 and R=1+sum_{i=1}^4 c_i x^i, c_i in {0,...,min(p,3)-1}, computed the truncated inverse of R, then literal multiplication by t=x^a/R on K[x]/x^d. All 3694 power-rank comparisons gave rank(t^k)=max(d-ak,0), in 46 distinct (p,a,d) cases.

Independent trace-matrix replay: 576 cases, fields above, a=1..6, binary coefficients through degree 3, L=1..3. Work in K[x]/x^(aL). Expand t^j x^i, 0<=j<L,0<=i<a. Their leading powers are distinct and unit for R(0)=1; triangular elimination expresses x^h x^i in that literal basis. For each h compute trace as the sum of the diagonal coefficients grouped by j. Form the full multiplication matrix of the trace Gram matrix on (A/t^L)^a over K. In every case its nullity was min(aL,d) (or aL for inseparable input), agreeing with the theorem without dividing by any root difference.

## Connections and scope

* [Tree-homometric Smith separation](https://github.com/eliottcassidy2000/math/commit/ff87089c14f360ab9421e21a579c5b0cc5c8a617) distinguishes determinant from primary factors; here the complete Smith partition follows from the marked uniformizer, not only the discriminant.
* [Cyclotomic Cayley critical packets](https://github.com/eliottcassidy2000/math/commit/c7e363523a6dfbb8629d49b28b23a66ab638d2a3) use character packets to identify integral torsion; the wild root packet instead needs the actual derivative valuation.
* [THM-1020 reflected-band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md) is a contrasting exact independence criterion: the residue top coefficient form remains perfect even when the unmarked trace is zero.
* Lagrange's [one-column circulant exponent](https://github.com/eliottcassidy2000/each-problem/commit/cbc2e9346923c633cdd824671d5bf3d530290ec5) likewise separates the order from the largest denominator of a marked inverse. Here the trace dual's largest denominator is exact, including wild characteristic.

This does not imply the vanishing of the moment ghosts, prove full GMC, or identify the small-root packet's global Galois group. It identifies a precise integral obstruction in the same local ramified module. Possible next step: replace the ordinary trace read by the unimodular lambda read in the prime-power ghost compiler, explicitly tracking the loss of precision.
