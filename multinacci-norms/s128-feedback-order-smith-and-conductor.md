# Exact torsion, conductor and overlap of integral feedback orders

Chronological sweep 18, [S128 source](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session128_triadic_pisot_feedback_20261031). The archived feedback theorem computes index b^(k(k−1)) and operator image index b^k but not their invariant-factor and overlap structure. This is an all-degree integral refinement, not a new gain classification.

Let O=Z[β] be an order free in a monic power basis of rank k, β a unit. For reduced a/b with b>0 assume u=b−aβ is a unit in O (the source's exact norm gate). Define λ=bβ/u, O'=Z[λ]⊆O. All statements also hold for a monic finite free quotient ring under these unit hypotheses.

## 1. Exact Smith form

**Theorem.** The inclusion O'⊆O has Smith factors

1,b²,b⁴,…,b^(2k−2).

In particular O/O'≅⊕_{j=1}^{k−1} Z/b^(2j), rather than merely an index of b^(k(k−1)).

Proof. At a prime p dividing b, gcd(a,b)=1 makes a a unit in Z_p. Set θ=u^(-1). Then Z_p[θ]=O⊗Z_p: certainly θ lies in O; conversely θ is a unit and its inverse is an integral polynomial in θ by Cayley–Hamilton with unit constant term. Hence β=(b−θ^(-1))/a belongs to Z_p[θ]. Therefore 1,θ,…,θ^(k−1) is a Z_p basis of the same full order. The exact Möbius shift is

λ+b/a=(b²/a)θ.

Since b/a is an integral scalar locally, O'⊗Z_p=Z_p[b²θ], whose basis in O⊗Z_p is 1,b²θ,…,b^(2k−2)θ^(k−1). This gives the claimed local diagonal inclusion.

At p not dividing b, b+aλ=b²/u is a unit in O⊗Z_p. Its inverse is again an integral polynomial in that element (characteristic polynomial has p-unit constant), and β=bλ/(b+aλ) is in Z_p[λ]. So the two local orders coincide. The Smith factors follow prime by prime because the exponents 0,2v_p(b),…,2(k−1)v_p(b) are already ordered at every prime. This also proves the determinant index without invoking any discriminant theorem. QED.

## 2. Exact conductor

The conductor {x∈O: x O⊆O'} is precisely

b^(2k−2) O.

Inclusion of that ideal follows immediately from the local diagonal basis. Conversely at p|b use the linear functional L extracting the coefficient of θ^(k−1). The pairing (x,y)↦L(xy) on O_p is perfect: in the power basis its matrix has zeros for i+j<k−1 and ones for i+j=k−1, so reversing columns makes it triangular with unit diagonal. If x O_p⊆O'_p then L(x θ^j) is divisible by b^(2k−2) for every j. Perfectness forces every coordinate of x divisible by b^(2k−2). At every other prime the conductor is the whole order. Gluing proves the formula.

This shows why the highest Smith factor, not the determinant index, controls the conductor. The exact missed mixed direction can be recovered as a single top-coefficient pairing against named powers.

## 3. Two lattices and their actual intersection

The operator image J=λ O equals bO because β and u are units. Thus O/J has k Smith factors b. At p|b in the same θ basis:
O'=diag(1,b²,b⁴,…), J=diag(b,b,…).

Consequently

O/(O'+J) ≅ (Z/b)^(k−1),
O/(O'∩J) ≅ Z/b ⊕ ⊕_{j=1}^{k−1} Z/b^(2j).

These follow by taking componentwise minimum and maximum valuations. The quotient by the sum is the exact common lost residue register; simply concatenating the two index numbers loses it. In particular the sum does not cover O unless b=1 or k=1. The standard exact sequence
0→O/(O'∩J)→O/O'⊕O/J→O/(O'+J)→0
exhibits the precise cross-check at the overlap. This is the integral analogue of a two-observer pullback and of the named-clock repair in S126.

## 4. Examples

Every multinacci degree has the gain 1/2 because 2−β=β^(−k). The feedback time generator is λ=2β^(k+1), and O' has factors 1,4,16,…,4^(k−1). Conductor is 4^(k−1)O: the powers-of-four hierarchy appears as actual integral spacing rather than numerology.

At the exceptional cubic gain 56/103, λ=−103 β^17. The exact factors are (1,10609,112550881); the order conductor is 103^4 O, and the operator image is 103 O. Their common residual quotient is (Z/103)^2. At the cubic 1/2 gain the Smith factors are (1,4,16) and common quotient (Z/2)^2, not merely the order index64 or image index8.

Independent exact gcd-of-minors controls verified all expected determinantal divisors for 1/2 gains at degrees3…8 and the cubic 56/103 gain. The proof is all degrees. By S127's new dyadic theorem, the positive sparse inverse-power source supplies only the canonical 1/2 gain at degrees≥4; we do not assert that every integral gain must come from that cyclic source.

## Archive transfers

S128's triadic representation retains the named recurrence window; the present Smith lattice identifies precisely which windows survive a generator change. The Pisot nonunit area defect needs finite places: the same denominator b now controls a complete tower of even valuations, not just Haar volume b^(−k). The twisted substitution keeps eigenvalues but changes digits: similarly the feedback field is unchanged while the integral order differs and cannot be identified before localization. These separate algebraic, topological and geometric mechanisms all require carrying the basis/port marks, not just a numerical index. This is a concrete model for absolute-shtuka integral gluing, not a construction of the sought global object.
