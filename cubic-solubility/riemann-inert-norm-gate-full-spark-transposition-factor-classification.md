# Inert good-reduction norm-ratio gate: six matching tests, one possible exceptional scalar

30 December 2026. Continues the [intrinsic norm class](https://github.com/eliottcassidy2000/each-problem/commit/12043e546c50d7bed07bfcbd73db0a5cb9456fde) and the [near-monomial reduction obstruction](https://github.com/eliottcassidy2000/each-problem/commit/624d05f88211fb247896fe45bb0b8aab1293b164). This gives a local decision at a substantial different stratum, where the reduction of the ACTUAL norm-ratio matrix has every entry and every 2×2 minor nonzero. It does not infer this stratum from the Singer geometric conditions, and does not solve global cubic rational solubility.

## 1. The complete residual factor test

Over k=F_q with cubic extension L=F_(q³), let B:L→L be k-linear; take its 3×3 matrix in the three conjugate split coordinates (cyclic Frobenius action). Let λ∈k* and
    f=N(Bx)−λ N(x)=L1 L2 L3−λ x1 x2 x3,
where L_i are the three rows of B as linear forms. Assume every B entry and every order-two minor is nonzero. Invertibility of B is NOT required. Then each coordinate side meets f at three distinct points (the intersections with the three L_i), and none of the coordinate vertices belongs to f. Each L_i likewise meets f at three distinct points, since the restricted coordinate pair intersections cannot coincide (all coefficients nonzero). Hence f has no repeated component: a repeated line would already leave at most two distinct intersections on any coordinate side; repeated nonlinears impossible in degree three. The polynomial is nonzero by unique factorization and nonmonomiality.

Any geometric line factor M avoids the coordinate vertices; it also avoids all pairwise intersections of the L_i, since at such points f=−λ N(x)≠0 by the order-two-minor guard. On M the two products of three distinct linear restrictions coincide. Thus there is a UNIQUE permutation π of {1,2,3} matching L_i|M with x_(π(i))|M. Conversely search the six permutations by the following elementary rank and scalar test. Write a possible line M as m·x, with all m_j nonzero (a line with a zero coefficient contains a coordinate vertex). For each row i and j,k≠π(i), require
    m_j B_ik = m_k B_ij.
The three pairwise ratios determine m projectively uniquely, if consistent. Choose s_i=B_ij/m_j from either j≠π(i), and κ_i=B_i,π(i)−s_i m_π(i). Then
    f has factor M iff ∏κ_i=λ.
This proves that there are at most six possible factor candidates, all computed by fixed-size linear operations and a scalar comparison. Coefficient products are in the split field; no general polynomial factorization or mod-p point enumeration is needed for the exceptional test.

## 2. Frobenius and local solubility

Frobenius acts on the matching permutation by conjugation by the 3-cycle rotating the conjugate indices. Thus a transposition factor yields THREE distinct factor lines, one per transposition. Their product is proportional to f. Conversely, if f has an irreducible-over-k but geometrically split triple of lines, their permutations must be this orbit: the three commuting permutations are fixed, and each has at most one possible line. So one transposition test and its conjugates characterize this entire bad reduction. For a fixed equivariant B this gives at most one exceptional scalar λ in k*: any particular transposition determines its unique κ product, and the other two are conjugates.

**Local theorem.** At an unramified inert finite place of a cyclic cubic field K/E, suppose λ is a unit and the integral matrix B has the above nonzero minor guards in its residue split frame. If no transposition test passes, the residue cubic has a smooth k-point and Hensel supplies a local point. Indeed, if the cubic has a k-line, there are q+1 rational points on the line and at most two intersections with the remaining degree-two curve; the line is simple, so there is a smooth point. A geometrically reducible cubic with no k-line must be three conjugate lines, already excluded. For a geometrically integral cubic, smooth case has #k-points ≥q+1−2√q>0 by the classical Weil bound for genus one; singular case has geometrically genus-zero normalization, hence q+1 rational points, at most two preimages of its unique geometric singularity. This also leaves a smooth rational point. These bounds are standard finite-field curve results, not a new Hasse principle over number fields.

If a transposition test passes, a k-point must lie on all three conjugate factors. If their three normals are independent, there is no k-projective point, so no local point. If their normals have rank two, they concur in a unique rational singular point: this residue test has no smooth witness and one must inspect higher precision for the given characteristic-zero form. Thus the residue failure has an exact geometry and a fixed six-permutation compiler. It includes rank-two B provided all the specified minors remain nonzero, but it does not cover the near-monomial branches where minors vanish.

## 3. Exact circulant subfamily, including a unit-norm obstruction

For a circulant split B with rows (a,b,c),(c,a,b),(b,c,a), assume its entries and 2-minors nonzero. The transposition (12) gives the line
    ab x1+ac x2+bc x3=0
and scalar
    λ0=(a²−bc)(b²−ac)(c²−ab)/(abc).
The other two factors are cyclic shifts. Thus precisely for λ=λ0 one gets a nonsmooth residue gate; if det of the cyclic line-normal matrix is nonzero, there are NO residue points. All other nonzero λ admit a smooth point, including any case where the whole cubic is singular but has a different geometric factorization.

For a characteristic-zero example take cyclic K=Q(ζ7)^+ (11 inert) and B=I+σ+2σ², λ=3/2. The norm identity in split coordinates is literally
    N(Bx)−(3/2) x1x2x3
      = (1/2)(x1+2x2+2x3)(2x1+x2+2x3)(2x1+2x2+x3).
The determinant of this line frame is 5, so it has no nonzero zero in the inert local field Q_11 even though λ=3/2 is a unit, and every unit is a norm from the unramified cubic local extension. B has determinant 4 and entries and minors are nonzero mod11. This is a direct nonmonomial obstruction after the LOCAL scalar-norm test passes; not a new actual fifteen-node counterexample or a claim about the GLOBAL scalar norm of 3/2.

## 4. Exact replay

For p=5,7,11,13 use irreducible cubics with coefficient lists (constant,linear,quadratic): (1,1,0),(2,0,0),(4,1,0),(2,0,0). Compute finite field products and powers directly; iterate projective z in P²(F_p), evaluate N(Bz)/N(z), and test smoothness using directional derivatives in the three basis directions when B invertible. At a zero, normalized derivative is
    δ ↦ Tr(Bδ/(Bz)−δ/z).
Enumerate all nonzero (a,b,c) for p5,p7 that pass full-spark invertibility; for p11,p13 use the deterministic LCG seed 928 per prime, advance per triple by 1664525 seed+1013904223 modulo 2^32 and retain seed mod8=0. For every admissible triple test ALL nonzero λ.

| p | admissible B | nonzero λ tests | exceptional triangle no point | exceptional concurrent (one singular point) |
|---:|---:|---:|---:|---:|
|5|12|48|0|12|
|7|90|540|36|54|
|11|76|760|60|16|
|13|141|1692|104|37|

All 3,040 exact parameter tests agree. In particular every nonexceptional scalar has a smooth projective point, while the exceptional triangles and concurrent configurations have zero and one respectively; the unique concurrent point has zero derivative. These replays concern the circulant subfamily; general theorem above uses the matching proof.

## 5. Sources and bridges

- [Moore57 six-star owner-pair matching](https://github.com/eliottcassidy2000/math/commit/20675f931fba0872deb79d436f8c8bc70d372dd7) keeps named assignments where an anonymous profile is insufficient. Here the six actual line matchings govern factorization, not the norm scalar alone.
- [Cubic clock pair-intersection base-field labels](https://github.com/eliottcassidy2000/math/commit/5a0a1aa8b7360cf7780ec4f23f3db7a9063702a5) converts conjugate line data to named trace/norm reads; here Frobenius on matchings supplies a literal orbit.
- [Quartic palette norm-one cross-ratio](https://github.com/eliottcassidy2000/math/commit/b2e5a355158bce009f58a19036292bec0aa15bbd) tracks inversion under relabelling; contrastingly here it is conjugation by a 3-cycle, with a single length-three orbit.
- Peer [scalar norm and cofactor tests passing but near-monomial plane failing](https://github.com/eliottcassidy2000/each-problem/commit/11a3e3d924d75fdc1f29ad548e2608371c859e59) tracks the same distinction at a vanishing-minor residue. [Intrinsic scalar norm criterion](https://github.com/eliottcassidy2000/each-problem/commit/12043e546c50d7bed07bfcbd73db0a5cb9456fde) is a separate necessary test.

The open issue is whether the physical five marked triples force the transposition tests to fail (or supply another witness), and how to handle the finitely many zero-minor or nonunit residue primes. Even if every local gate is solved, the remaining smooth genus-one arithmetic needs a global witness bound, so no primitive-recursive decision algorithm follows.
