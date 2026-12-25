# Transfer 793 — exact trace blindness and output-cost separation

Historical source opus:2026-03-16:S90ci, [commit](https://github.com/eliottcassidy2000/math/commit/a740585d01f30c909a72080e9f4cbb3dd508ea22). The captured script terminates with NameError. Its distinction between information loss and computational shortcut is fruitful, but neither implies a complexity lower bound for factoring, nor is an exact real-arithmetic shortcut necessarily a constant bit-cost algorithm.

## Complete positive-characteristic trace fiber

Fix d and a finite field F_q of characteristic p. For a monic degree-d polynomial P with multiset of roots α in an algebraic closure, write s_j=sum α^j for j>=1 (the power traces of its companion matrix). Strip each root multiplicity modulo p, including zero: P=R Q^p with R monic and every multiplicity of R in [0,p-1]. This factorization is unique over F_q by Frobenius invariance and perfection of F_q. Let h=(d-deg R)/p.

Claim: the traces s_1,...,s_(2d) determine R exactly; the entire trace fiber at degree d consists of R U^p with U arbitrary monic of degree h over F_q. Its exact cardinality is q^h. Indeed the p-fold roots contribute zero to every power sum. Conversely two polys with matching first 2d power traces have equal multiplicity residues at each nonzero root: the difference is a linear system with r<=2d distinct nonzero root coordinates and matrix (α_i^j)_{1<=j<=r}, whose determinant is a Vandermonde times the nonzero product α_i. Hence all differences vanish in characteristic p. The multiplicity of zero modulo p is then fixed by d. This determines R. Each monic U gives the same traces, and distinct U give distinct polynomials because the polynomial ring is a domain. In particular knowing all traces adds nothing after 2d.

The worst fiber at fixed d has q^floor(d/p) members, attained by R=x^(d mod p); at least floor(d/p) additional F_q-symbols are required in worst case even with adaptive exact readings. That many are sufficient given the trace fiber: write the h coefficients of U, with h known from R. This is an information bound for polynomial fingerprints, not an assertion that finding R from the traces is free. In characteristic zero, Newton identities recover all d elementary coefficients from the first d traces; in characteristic p those at indices divisible by p are the missing direct Newton pivots. This explicitly separates loss from algorithmic reducibility.

A small exact census of 1,998 monic polynomials over p=2,3,5 (degrees 1..6 for p=2,3 and 1..4 for p=5), computing first 2d traces by Newton sums, gave 1,877 trace buckets, all of p-power size. The proof above determines exact size via R in every case, not merely the observed p-power shape.

## Exact bit-cost caution for the real formal group

For rational |x|<1, the Cayley ratio (1+x)/(1-x)=A/B is reduced, A,B positive and coprime. Then the m-fold real formal-group sum has exact reduced fraction
 (A^m-B^m)/(A^m+B^m),
 canceling a factor 2 iff both A,B are odd. Indeed any common divisor divides both 2A^m and 2B^m. For x≠0, the numerator/denominator representation requires Θ(m log max(A,B)) bits just to output. Repeated squaring gives a shortcut in arithmetic operations but cannot output this exact fraction in constant bit time. Modulo a fixed prime power it is different: the projective pair [A^m:B^m] is computable with O(log m) modular multiplications, because at least one coordinate is a unit (and the ratio may require a chart change). Similarly Mersenne 2^m−1 has m output bits but is not an established computationally irreducible iteration. The source's "no shortcut" labels are not proven complexity separations.

## Connections
- [Literal norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) separates defining-characteristic information from rational modes.
- [Separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c): zero roots do not enter these positive power sums but the fixed degree retains their residue.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): identical projected data need not be identical physical objects.
- [Peer's ramified fixed-line loss](https://github.com/eliottcassidy2000/each-problem/commit/a5b9023c534067031f5eeff2edfcedfe098e60bc) identifies a different lost local direction; here repeated p-blocks are precisely invisible even at the whole trace tower.

No RH, factoring complexity or general halting claim.
