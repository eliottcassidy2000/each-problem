# Top Smith slots of the primitive Radon line lattice

For q=p^e let G_e=(Z/q)^2, let L_e⊂Z^{G_e} be spanned by every primitive line indicator, and put C_e=Z^{G_e}/L_e. This extends the [minimal named basis and integral-index theorem](https://github.com/eliottcassidy2000/each-problem/commit/9ba53d351c496f92d421e7f9e83c57a860ba0040). Even at q=4 the maximum denominator is not q.

For e≥2 the subgroup obtained by multiplying by q has an exact canonical description:

    p^e C_e ≅ p^(e−2) C_(e−1), by pulling back the coarse point classes.

Consequently the exponent of C_e is exactly p^(2e−1). If m_e(j) counts Smith factors of valuation j, then m_e(j)=m_(e−1)(j−2) for j>e. In particular the top slot p^(2e−1) always has multiplicity p(p−1)/2; only the high factors are classified by this recursion, not the entire Smith form.

## Point balance and intersection

Write π:G_e→G_(e−1) for reduction and let π* pull back a function. We first have

    L_e ∩ π*Z^{G_(e−1)} = π*L_(e−1).

Indeed the cited integer selection yields a basis for L_e, not just an independent set over Q: the coarse basis rows arise by replacing the extra fine row with the sum of its p lifts, an integral unit row operation. Every omitted fine row is then its pulled-back coarse row minus the p−1 retained rows in its packet; every coarse row is an integral combination of the coarse basis by induction. After the replacement, the remaining fine rows have independent top-conductor projections, by the direction-wise block proof. Thus no nonzero integral combination of them contributes a vector entirely in the coarse subspace. This establishes the intersection and injects C_(e−1) into C_e via π*.

For x∈G_e let U_e(x) be the sum of all primitive lines through x, as a vector. For y≠x, if v is the minimum valuation of the two coordinate differences then U_e(x)(y)=p^v: after unit-scaling an invertible change of axes takes y−x to (p^v,0), and only directions (1,a) with p^v a=0 qualify. At x the count is q+q/p. Comparing to the coarse count gives the literal identity

    p^e e_x = U_e(x)−π*U_(e−1)(πx)+p^(e−2) π*e_(πx).

Both line-sum terms lie in L_e. Therefore multiplication by p^e in C_e lands in the injected coarse group and has image exactly p^(e−2)C_(e−1) (all coarse point classes occur). For e=1, the same point balance is simply p e_x=U_1(x)−1. Thus the exponent is p at e=1 (the index is nontrivial), and inductively p^(2e−1).

Comparing cyclic summands of the image identity gives the high Smith recursion. At level one, over F_p the line indicators span precisely polynomials of total degree ≤p−1. A line indicator is of that type by Fermat; conversely every power of a linear form is a linear combination of its parallel line reads. For homogeneous degree k≤p−1 use k+1 slopes and Vandermonde, with the binomial coefficients nonzero mod p, to obtain every monomial. The evaluations of these monomials are independent over F_p. The rank is p(p+1)/2 and every remaining factor is p, giving the claimed top-slot multiplicity at all levels.

## Independent small checks

A p-adic unit-pivot elimination on the full rectangular line bank (dividing the residual block by p at each step, starting mod p^(2e)) gave valuation multiplicities, in ascending order:
- q=4: (9,4,2,1).
- q=8: (30,6,19,6,2,1).
- q=16: (96,30,36,64,21,6,2,1).
- q=9: (36,27,15,3).
- q=25: (225,250,140,10).

These confirm the forced high recursion without assigning a formula to the remaining slots. This is ordinary finite grid reconstruction, not a global geometry or a statement about the sufficiency of line data for higher-pattern masses.

Three archive parallels: [coset quotient loses sheet lifts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10628-L10635) distinguishes the line quotient from its actual integral lift; [grid-symmetric tiling spine](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35672-L35679) separates a level count from compatibility under refinement; [coordinate-resurrection repair](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43184-L43191) keeps the actual missing register. The [Petersen Smith calculation](https://github.com/eliottcassidy2000/each-problem/commit/3690af68efe1d9886e166b0ea04bb771a61f851c) likewise separates a determinant from its individual primary slots.
