# Sharp dimension of the ternary shear and affine carry clock

Source: December 28 conversation corpus, segment 77, lines 33555–33984 (Slack research thread 1798446397.496429). This is a representation theorem, not a proof of Collatz.

**Theorem 1.** For odd prime p and primitive unit g modulo p^k, the minimal dimension of an F_p-linear action A admitting an injective *set* encoding E of Z/p^k with E(gx)=AE(x) equals 1 for k=1, and p^(k−2)+1 for k≥2.

Proof: the orbit of E(1) has period (p−1)p^(k−1). Restrict A to the span of this orbit, where it is invertible. Over an algebraic closure, the p-part of a Jordan block's order is at most p^ceil(log_p d), since (I+J)^(p^a)=I+J^(p^a). Hence d>p^(k−2). Conversely use A=ḡ(I+J), J e_i=e_(i−1), J e_1=0, in dimension d=p^(k−2)+1. The valuation stratum v_p(x)=k−1−j consists of a single g-orbit of length (p−1)p^j. Map it equivariantly to the orbit of e_1 for j=0, and e_(p^(j−1)+1) for j≥1. These orbits have exactly the prescribed lengths by the binomial identity and coprime scalar order; they are disjoint. Map zero to zero. The k=1 case uses the scalar action.

For p=3, g=2 is primitive for every k by v_3(4^(3^a)−1)=a+1. The dimensions are 1,2,4,10,28,...; at k≥2 they are even, so the optimal action lies in SL. This explains the mod-9 balanced digit shear yet excludes digitwise fixed-width linearizations at higher rungs.

**Theorem 2.** If the same encoding must also admit an affine map for x↦x+1, the minimal dimension is p^(k−1); this bound realizes all unit multiplications and translations simultaneously.

Lower bound: augment the affine map by a constant coordinate 1. The orbit has length p^k, forcing d+1>p^(k−1) by the same argument. Upper bound: set d=p^(k−1); encode x by the positive-degree coefficients of (1+z)^x in F_p[z]/(z^(d+1)). The constant coefficient is 1. The element 1+z has exact order p^k since its p^(k−1)-st power is 1+z^d≠1 and its p^k-th power is 1. Translation by a acts by multiplication by (1+z)^a, an affine coefficient operation. Multiplication by a unit g is substitution z↦(1+z)^g−1, affine (indeed linear on the positive-degree coefficients). These operations preserve truncation and exactly realize the entire affine group.

Thus multiplication-only dimension 2 at mod 9 becomes 3 when retaining addition; mod 27 becomes 4 versus 9; mod 81 becomes 10 versus 27. The carry costs real extra information. This is a resource obstruction, not an obstruction to nonlinear or variable-length encodings, and does not force a Collatz descent.

Three archive lenses:
- [Kaczynski's valuation-shear deadline polytope](https://github.com/eliottcassidy2000/math/blob/0fcb4934fb2018e4fca2a2ad1dc0c1e6d1b2b2b1/05-knowledge/results/kaczynski_valuation_shear_deadline_polytope_and_odd_alphabets_20261212.md): query complexity versus state dimension.
- [Rule 120 Fibonacci transparent seams](https://github.com/eliottcassidy2000/math/blob/0fcb4934fb2018e4fca2a2ad1dc0c1e6d1b2b2b1/research/rule120-exact-all-width-fibonacci-transparent-seams.md): legal seam language versus faithful state register.
- [Guarded Ferrers dyadic sandwich](https://github.com/eliottcassidy2000/math/blob/0fcb4934fb2018e4fca2a2ad1dc0c1e6d1b2b2b1/research/dyadic-sandwich-double-divisor-balance-and-guarded-ferrers.md): primitive-prime orders constrain multiplicative orbit length, not additive carries.
- [Hadamard's odd-unit height and integral center](https://github.com/eliottcassidy2000/math/blob/0fcb4934fb2018e4fca2a2ad1dc0c1e6d1b2b2b1/research/hadamard-collatz-odd-unit-height-blocks-and-integral-center-obstruction.md): keeping an arithmetic center and height is additional to modular equivariance.

Exact finite replay: all 14 combinations p=3,5 k=1..5 and p=7 k=1..4 passed orbit-length/disjointness assertions. The proof does not depend on the checks.

Next: a nonlinear register retaining unit action, carry, and source-conditioned height; the parallel to Chan–Pak signed dyadic trees is residue coverage versus renewable physical ports. No universal descent or count coverage follows.
