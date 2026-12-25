# S71s transfer: golden Walsh has an exact 5-primary Smith ladder

Source [Opus March 14 S71s](https://github.com/eliottcassidy2000/math/commit/956427bb5702ca5a60194524012360e173e2a1a5), index 340, transfer 604. The preceding [actual signed duality group](https://github.com/eliottcassidy2000/each-problem/commit/e725f7e921f2961b1894bb29ab1a7379a6ed1858) corrects the Fano group analogy. Here we keep the literal golden transform defined in Part 14, determine its complete integral cokernel on converse-invariant inputs, and resolve the exceptional affine H=3 chamber.

## 1. Golden coefficients are integral, not an independent Fourier spectrum

Let τ=(1+√5)/2, ψ=1−τ, and m≥1. For a function f on F₂^m, set
G_S(f)=Σ_x f(x) τ^{|S∩x|} ψ^{|S\x|}.
The actual kernel is the m-fold Kronecker power of D=[[1,1],[ψ,τ]]. The ordinary unnormalized Walsh transform is W_T(f)=Σ_x (-1)^{|T∩x|} f(x). Since (ψ,τ)=(1,1)/2−√5(1,−1)/2,
2^{|S|}G_S(f)=Σ_{T⊆S}(-√5)^{|T|} W_T(f).
This is an invertible triangular change of basis by Boolean zeta; the inverse is ordinary Möbius inversion, divided by the indicated diagonal. The two transforms are not literally the same transform.

Assume f is integral and f(x)=f(x+1). Galois conjugation exchanges τ,ψ, hence equals complement on the summand. Thus G_S is a rational algebraic integer, so an integer. Odd Walsh degrees vanish and
2^{|S|}G_S=Σ_{T⊆S, |T| even} 5^{|T|/2} W_T.
All G_S recover the entire quotient input. This goes beyond recovering the Hamilton count from its Walsh table: the exact integral obstruction is next.

## 2. Full Smith normal form of the rectangular golden read

Let L be the rank 2^{m−1} lattice of integer complement-invariant functions, with basis the indicator of each antipodal pair. Let G:L→Z^{2^m} be the complete golden read. Then its nonzero Smith factors are
**5^j, repeated binom(m,2j), for 0≤2j≤m.**
The cokernel has free rank 2^{m−1} plus the direct sum of the indicated cyclic groups (j=0 gives trivial groups). The index in its saturation is 5^{m 2^{m−3}} for m≥2, and 1 for m=1, since Σ_even |T|=m 2^{m−2}. In particular the exponent is 5^floor(m/2). For n=4 tournament edge number m=6 the torsion factors are 5 (15 copies), 25 (15), 125 (1).

Proof at every odd prime: multiplying rows by 2^{|S|} is invertible over Z_(p). Apply Boolean Möbius inversion, an integral unitriangular map, to obtain only the even Walsh rows scaled by 5^{|T|/2}. The even Walsh rows form twice the character table of the quotient F₂^m/<1>; the pairing with its dual (even subsets) is nondegenerate. Its inverse has denominator a power of 2, so it is an invertible basis change over every odd localization. Thus the claimed 5-adic factors, and no other odd torsion, follow.

At p=2 extend scalars to the ring of integers O=Z[τ]. The matrix D has determinant τ−ψ=√5, a unit at 2, so D^{⊗m} is invertible modulo 2 over O/(2)=F₄. The complement-pair indicator columns are linearly independent in characteristic 2 because their supports are disjoint. Hence their images under the full golden transform are independent over F₄, and a fortiori over F₂ (those images have integral entries). Thus the original Z matrix has full column rank mod 2, with no 2-primary factors. The odd local computations and this full rank determine the integral Smith factors.

An exact physical entry is particularly convenient for replay. Choose one representative x in each complementary pair, put a=|S∩x| and b=|S\x|. The pair's contribution is (-1)^min(a,b) L_|a−b|, where L_k=τ^k+ψ^k is the Lucas sequence L₀=2,L₁=1. This follows from τψ=−1. This is the promised Fibonacci connection, on the actual integer observer, not on a conjectured recursive hierarchy.

## 3. A general wedge test for fixed level indicators

For any nonempty relabeling-invariant fiber B of tournaments on n≥3, with average cyclic-triangle count c̄, the expectation of S_ij S_ik over uniform B (S_ij=+1 if i→j, -1 otherwise) is
(1−4c̄/binom(n,3))/3.
Indeed the three centered wedges on a triple sum to +1 for a transitive triple and −3 for a cycle. Relabeling makes the oriented wedge expectation identical. Consequently when c̄≠binom(n,3)/4, every degree-two physical wedge is active in the indicator's Walsh support (with a fixed sign correction for the chosen edge-coordinate convention). Any stabilizing XOR translation is orthogonal to every active wedge, forcing equal bits on neighboring edges of the line graph of K_n. If B is also converse invariant, its stabilizer is exactly {0,1}.

For a Kemeny minimum k, any optimal order has k backward arcs; every cyclic triangle includes one of these arcs, and an arc is in at most n−2 triangles. Therefore c̄≤k(n−2). For all attained k<n(n−1)/24 the stabilizer is exactly {0,1}. The [peer's subsequent transposition argument](https://github.com/eliottcassidy2000/each-problem/commit/4b00e8f2384681181fea3e5a524f435ac034b3ca) gives a much broader gate, namely k attainable at n−3. Neither argument handles the entire upper fringe. Our wedge formula also applies to non-Kemeny fibers.

## 4. H=3 affine at exactly n=3 and n=4

Use the odd-cycle packing identity H=Σ_j 2^j a_j, where a_j counts collections of j vertex-disjoint directed odd cycles (each cycle counted up to rotation) and a_0=1. H=3 iff precisely one directed odd cycle exists. Every nontransitive tournament contains a directed triangle. With exactly one triangle, any vertex outside it must either dominate all three or lose to all three, since a nonconstant orientation to a directed triangle would form another triangle. The remaining vertices form a transitive tournament. On contracting the triangle to a point the resulting tournament is transitive: any directed triangle involving the contracted point would yield another physical triangle. Conversely an ordinal sum of a single cyclic triple and singletons has H=3. Thus the labeled count is 2 binom(n,3)(n−2)!=n!(n−2)/3.

At n=3 the two orientations are one antipodal pair, an affine line. At n=4 the fiber has 16 points and is exactly the locus where all three distinct undirected Hamilton 4-cycles have an odd number of arcs opposing their traversal. For an ordinal join of the triangle and singleton, each such cycle passes through the three triangle vertices in a consecutive path; those two inner arcs agree or disagree together, while one singleton arc agrees and the other disagrees. Thus the three conditions hold. Their two independent binary equations leave 16 words (the three 4-cycle edge supports XOR to zero and the affine constants are consistent). This proves equality. Its translation kernel is the orthogonal of the 2D span of the 4-cycle supports, dimension 4. At n≥5 the wedge criterion applies because c̄=1 and binom(n,3)>4. The stabilizer has only two elements while the fiber contains more than two; a nonempty affine space is translated freely by its entire direction space. Hence no larger n has an affine H=3 fiber.

More generally every attained H=h with h−1 < binom(n,3)/2 has exact reversal stabilizer: c_3≤(h−1)/2 by the same packing identity. This is sufficient, not necessary. At n=6 two other H-levels 19 and 27 have zero wedges, yet direct tests still give only reversal. The exact H=3 level set is a 16-point affine coset at n=4, not the complete cube or a projectivization of it.

## 5. Checks and restrictions

For m=1..7 computed the physical Lucas matrix with all 2^m rows and 2^{m−1} columns. Gaussian elimination mod 2 gave ranks 1,2,4,8,16,32,64. Pivot-by-minimum-5-valuation elimination mod 5^{m+1} gave multiplicities [1], [1,1], [1,3], [1,6,1], [1,10,5], [1,15,15,1], [1,21,35,7]. To reproduce, scan each remaining rectangular block for a nonzero entry of least valuation, swap into the diagonal, divide its unit part modulo the remaining power, and eliminate column entries. The proof, not the finite test, establishes all m.

Enumerated 33,864 labeled boards of orders 3..6 (Hamilton DP, minimum backward-arc subset DP, literal triangle count). H=3 counts 2,16,120,960, with translation stabilizer sizes 2,16,2,2. At n=6 H=19 and H=27 fibers have 1,440 and 480 boards with average five cyclic triangles; both stabilizers are {0,32767}. All attained Kemeny levels through six have nonzero wedges. The peer independently checks through seven. For the subset DP, fix the last vertex v and minimize cost on the remaining set plus its outgoing arcs toward that remaining set. For the n=4 affine test use cycle traversals 0123,0132,0213; among the 64 masks the parity 111 occurs on precisely the 16 one-triangle boards.

The archived golden odd-cycle evaluation examples use triangle count alone, not the full independence polynomial I. For n≤5 no two odd cycles can be disjoint, hence I(τ)=1+τ(H−1)/2; it cannot split any H fiber. At n≥6 the full degree-two packing coefficient is meaningful. The Gold transform above is a different observer (whole array over labeled boards). No PSL(2,7) constraint on all tournament invariants follows from seven named analogies; the prior session computed a dihedral subgroup instead.

## Archive lenses

- [Berggren wall and Fibonacci projective cycles](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/07-reflections/berggren-wall-and-fibonacci-projective-cycles-share-one-signed-c4-class-codex-20260816.md): the actual integer Lucas kernel, as opposed to shared real growth rates, specifies a lattice.
- [Gilbreath affine overlapping-circuit defect](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/research/gilbreath-affine-mirror-three-kernel-dimension-overlapping-circuits.md): physical coordinate constraints, here the two four-cycle equations, decide the affine exception.
- [Marked frieze wedge rational Gram transfer](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/research/marked_frieze_wedge_mc3_rational_gram_and_quantifier_transfer_20261215.md): actual stabilizers and integral charts matter at exceptional residues.

Next question: does a fixed-size high Kemeny fringe have an unavoidable even mode of degree four when its wedge vanishes? Can the golden Smith coordinate flag be used to certify this without enumerating all tournaments?
