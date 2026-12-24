# Math transfer 5281–5283: the singular vertex sector of the cut Gram

## Archive landing records

- [5281: S231](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S231.md), twelve-bit moving cores give consecutive odd Hamilton counts with a common interface; placement is separate.
- [5282: S232](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session232_automorphisms_20261109/README.md), endpoint stabilizers restore counts 7 and 21 that the global subgroup quotient misses; six and seven are the first orders for the two endpoint fibers.
- [5283: S233](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S233.md), h13/h29 nonunit loop composition with a bounded CRT selector, and a three-state transfer for linked transitive blocks. These do not settle Chan–Pak.

The new result likewise uses a different receiver after the original one becomes singular. Compare the [forward-edge cube-root divisibility proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798070549481059): its integral source data gives a uniform prime-power conclusion, rather than inferring higher precision from a sampled mod-3 statistic.

## Exact Smith law

Use the same full two-shore cut Gram on K_w as in the [good-prime note](https://github.com/eliottcassidy2000/each-problem/commit/d1b443b677b4804b8c100ccb7dfef53006517688), with 2≤a≤w−2, M=binom(w,2), A=a(w−a), z=w−2a. For an odd prime p dividing w−2 put c=v_p(w−2). If z≠0 put b=v_p(z), μ=min(b,c). The Smith exponents are: one 2v_p(A), w−1 copies of μ and w−1 copies of 2b−μ, with zeros filling out M. If z=0, replace the two groups by one group of w−1 copies of c and fill out M−w+1 finite exponents. Do not count zero Smith factors as exponents. The other singular case p|w is not asserted.

## Proof

The mixed swaps and incidence calculation in the previous note work without assuming p∤(w−2). In particular w is a unit here, and the cut lattice is I^(-1)(zH ⊕ p^{v_p(A)}Z_p·1), where H is the zero-sum vertex lattice. This time the all-ones edge vector E has unit norm M, so its sector splits off and contributes 2v_p(A). Put N=E^⊥ in the ambient edge lattice. The incidence I maps N onto H: any preimage of a zero-sum vertex vector has zero sum of edges, since summing the vertex coordinates doubles the sum of edges.

In N, take the ordered basis J of I^T H induced by any basis of H. Its Gram matrix is P=(w−2)G where G is unimodular. This is a primitive bank: pairing against J maps N surjectively onto the coordinate lattice by surjectivity of I and unimodularity of H. Choose vectors V paired to J by the identity, write D for their Gram matrix. Their joint Gram [[P,Id],[Id,D]] is invertible mod p because P vanishes there. The remaining orthogonal complement is unimodular and unrestricted.

The constraint in the joint block is pairing against J in z times the coordinate lattice. Its basis is J−VP and zV, the latter group omitted if z=0. In this basis the blocks are
  top: P D P−P; cross: z(Id−PD); bottom: z²D.
In the balanced case the top block gives c in every direction. In the unbalanced case with b≤c the whole matrix is divisible by p^b and has determinant valuation 2b(w−1), giving two full groups with exponent b. If b>c, the top block is p^c times a unit matrix and can be cleared integrally against the cross block. Its Schur complement is z²P^(-1), by direct block multiplication, giving the second exponent 2b−c. As before, redundant physical cut rows add only zero Smith factors.

## Exact controls

Least-valuation elimination of the actual Gram modulo p^6: 13 cases in the width/prime panels (5,3), (7,5), (8,3), (9,7), (11,3). At w=8, p=3, a=4, exactly seven factors have exponent 1. At w=11, p=3, a=4, exactly twenty factors have exponent 1, even though the incidence block itself has exponent 2. At w=11, p=3, a=2, only the scalar factor is nonunit, with exponent 4.
