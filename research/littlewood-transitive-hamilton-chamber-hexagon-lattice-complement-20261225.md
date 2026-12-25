# The H=1 chamber and its complement quotient have a free cubical hexagon lattice

Transfer 600/5413, reconciled index 336: [Opus S71o](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d). The archive saw connected sublevel sets but did not calculate their first homology. We give an all-order integral theory for the first sublevel, explicitly complementary to the [H<=3 second-homology theorem](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/tournament-H3-second-homology-cube-and-complement.md).

Let X_n be the **induced cubical subcomplex** of the orientation cube consisting of faces all of whose vertices have H=1. For n>=3 write Y_n=X_n/(converse). Then
    H_1(X_n;Z) ≅ C_3(I^n;Z) / boundary C_4(I^n;Z)
               ≅ im(boundary:C_3(I^n)->C_2(I^n)),
    rank b_n=2^(n-3)(n^2-5n+8)-1,
and
    H_1(Y_n;Z) ≅ Z^((b_n+1)/2).
In particular H_1 on both spaces is torsion free. The quotient rank is 2^(n-4)(n^2-5n+8), including n=3 where this is 1. These are chain groups of the n-dimensional vertex-address cube, not of the m-dimensional tournament orientation cube.

## 1. Exact geometric model

H=1 iff the tournament is transitive: an induced directed triangle already gives three paths, each extendible to any larger tournament by ordinary single-vertex insertion; a triangle-free tournament is transitive. Vertices of X_n are therefore permutations. In a transitive order, reversing a single arc preserves transitivity iff its endpoints are adjacent; two adjacent-transposition slots cannot share a site if the full two-face is to be transitive, since flipping both creates a triangle. Conversely disjoint adjacent swaps do commute and all combinations preserve transitivity. Thus X_n is the subcomplex K_n of the convex permutohedron P_n whose ordered set partitions have block sizes at most 2, each such face a product of edges. Adjacent swaps connect its one-skeleton, giving H_0=Z. Its k-dimensional cell count is n! binom(n-k,k)/2^k, choosing nonincident adjacent slots in an order and dividing by the 2^k orders of the pairs.

The whole orientation-cube *boundary* has a free antipodal quotient RP^(m-1) after geometric identification with a sphere, but the discrete tournament set modulo converse is merely a finite set, and this particular low-H cubical subspace has its own topology. Likewise contractibility of an ambient cube does not prove acyclicity of every sheaf or of a subcomplex. This fixes the archive's conflations.

## 2. Integral presentation

The full permutohedron is contractible and K_n contains its full one-skeleton. Its missing relative two-cells are exactly ordered partitions with one triple block and other sites singleton: each is a hexagon. Thus H_1(K_n)=H_2(P_n,K_n)=C_2(P_n,K_n)/boundary C_3(P_n,K_n).

Missing three-cells are of two forms: one four-block, or a triple and a pair. Canonically orient each triple by its increasing labels in its two-dimensional tangent hyperplane. A triple-plus-pair prism identifies the relative hexagons obtained by splitting the spectator pair in its two orders; all other facets are in K_n. The opposite product signs give the literal relation of equality. After these relations the generator is (A,L), where A is an unordered named triple and L is an arbitrary subset of the remaining sites before that triple, the others after. Spectator orders on either side disappear completely, since adjacent transpositions connect all their orders. There are binom(n,3)2^(n-3) generators, namely 3-faces of the n-cube with free coordinates A and fixed bits 0 for left and 1 for right.

A four-block S={s1<s2<s3<s4} has six square facets (two pairs) already in K_n and eight relative hexagons, one site split to the left or right of the other three. The canonical tangent orientation of the block with basis e_(s_i)-e_(s_4), i=1..3, gives boundary sign (-1)^(i-1) for the right singleton and its negative for the left (outward normal is respectively the positive/negative projection of e_(s_i)). Thus its relative boundary is the ordinary cubical boundary of a four-face, up to a harmless whole-cell sign. These exhaust all relative three-cells. This is an integral presentation: spectator relators identify basis elements without nonunit coefficients. Exactness of cubical chains of the contractible I^n proves the isomorphism and freeness. Taking alternating ranks through C_2 gives b_n=binom(n,2)2^(n-2)-n2^(n-1)+2^n-1.

## 3. Converse quotient, including torsion

Converse reverses all ordered blocks, and is the negative identity on the tangent plane of each hexagon, of orientation sign +1. On the corresponding 3-face of I^n it acts as central reflection, sign -1 on the free directions, exchanging spectator bits. Hence the equivariant lattice dictionary twists cube reflection by the sign representation. Reflection has trace zero on C_0,C_1,C_2 because n>=3 leaves at least one fixed bit; on H_0(I^n) it has trace1. Trace on ker(boundary:C_2->C_1)=im boundary C_3 is -1, and the sign twist gives +1. Therefore rational invariants rank (b_n+1)/2.

We also determine the integral group, rather than assuming rational transfer preserves torsion. Let G=C2. The exact sequence
  0 -> H_1(X_n) -> C_2^- -> C_1^- -> C_0^- -> Z^- -> 0
is G-equivariant, with superscript - denoting sign twist. C_i^- for i<=2 are free Z[G] because reflection pairs cells, and signs can be absorbed into representatives. Write K1=ker(C0^- -> Z^-), K2=ker(C1^- -> K1). The long exact sequences for group homology and the free middle modules give H_1(G,K2)=H_2(G,K1)=H_3(G,Z^-)=0 (the periodic resolution has differential -2 in odd degrees and 0 in even degrees on the sign module). Consequently H_1(X_n)_G injects into (C2^-)_G, which is free abelian, and the coinvariants are free of rank (b_n+1)/2.

The action on X_n is free: an ordered partition into blocks of size at most 2 cannot agree with its reversal for n>=3 (the first and last disjoint blocks would have to coincide). The double-cover fundamental group extension has cyclic quotient, so its abelianization yields
   0 -> H_1(X_n)_G -> H_1(Y_n) -> Z/2 -> 0.
For completeness the commutator subgroup of the larger group is generated normally by commutators involving the index-two kernel, since the quotient is cyclic. This identifies the left term and establishes injectivity. The extension need not split. Indeed restriction to any fixed three vertices is converse-equivariant and gives a map Y_n -> Y_3, where X_3 is the hexagon and Y_3 its three-edge circle. The class of the double cover pulls back from that circle. Thus any class of H_1(Y_n) with nonzero label in Z/2 maps to an odd integer in H_1(Y_3)=Z, and cannot be torsion. All classes with zero label lie in the free coinvariant subgroup. So H_1(Y_n) is torsion free, of the claimed rank. The left inclusion has index two.

## 4. All first homology dies at the next unquotiented rung

In the H<=3 chamber every hexagon above bounds a physical three-cube: free the three arcs of the triple, keeping spectator comparisons fixed. Its vertices have H=1 or3 by ordinal concatenation. The H_1 generators therefore die under inclusion, and the same braid hexagons give normal generators of the fundamental group of K_n because adding all two-faces gives the full permutohedral two-skeleton, which is simply connected. More precisely the H=1 -> H<=3 inclusion kills pi_1 even before invoking the known H<=3 retraction. For the complement quotient, the [H<=3 theorem](https://github.com/eliottcassidy2000/each-problem/commit/faf66f85ec068a3d4a4fbb4b75d5551501ce3953) gives simply connected double cover and quotient pi_1=C2. Hence the quotient H_1 persistence map is precisely reduction to the cover label Z/2, surjective, with index-two free kernel. This separates the geometric loop from the sheet-change bit.

## Exact checks

Independent GF(2) elimination on the literal square-edge boundary matrices of permutation adjacent-swap graphs, including the free complement quotient:
- n=3, cover: (6 vertices, 6 edges, 0 squares), boundary rank 0, b1=1.
- n=3, quotient: (3 vertices, 3 edges, 0 squares), boundary rank 0, b1=1.
- n=4, cover: (24 vertices, 36 edges, 6 squares), boundary rank 6, b1=7.
- n=4, quotient: (12 vertices, 18 edges, 3 squares), boundary rank 3, b1=4.
- n=5, cover: (120 vertices, 240 edges, 90 squares), boundary rank 90, b1=31.
- n=5, quotient: (60 vertices, 120 edges, 45 squares), boundary rank 45, b1=16.
- n=6, cover: (720 vertices, 1800 edges, 1080 squares), boundary rank 970, b1=111.
- n=6, quotient: (360 vertices, 900 edges, 540 squares), boundary rank 485, b1=56.
- n=7, cover: (5040 vertices, 15120 edges, 12600 squares), boundary rank 9730, b1=351.
- n=7, quotient: (2520 vertices, 7560 edges, 6300 squares), boundary rank 4865, b1=176.
These mod-two ranks are checks, not the proof of integral torsion freeness. Build permutations, edges from one adjacent swap, square faces from two swaps separated by at least 2 in slot index. For quotient, identify each cell with the cell on its reversed orders; the four boundary edges are summed mod2. Reduce each boundary by the earliest available edge pivot; graph connectivity gives b1=E-V+1-rank.

Three archive lenses:
- [H<=3 binary cube and complement](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/tournament-H3-second-homology-cube-and-complement.md) has the next-dimensional rank and sign twist; here the degrees shift down by one and the quotient torsion proof uses the three-site circle instead of a four-site projective space.
- [Information geometry](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a394c179360d9236d6a5c457f/07-reflections/information-geometry-of-tournaments.md) emphasizes that a scalar height filtration is a distinct space from the labeled cube.
- [Minimal flip iso-covering subcube](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/07-reflections/the-minimal-flip-iso-covering-subcube-a-gauge-that-breaks-at-n6-kps.md) contains the numerical polynomial (n²−5n+8)/2 in a gauge conjecture, but that is not a proof of a homology relation. Here its coefficient comes from the cellular Euler rank.
- Peer [non-coordinate Segre singularities](https://github.com/eliottcassidy2000/each-problem/commit/e85b43dca8f4876e89dccb75a35f59100e03522f) and the previous transfer's coordinate singularity proof are another case where the physical subcomplex is not the whole ambient space. Supporting search across each-problem, abstract-structures, translations and numerology located the H<=3 next rung, not the present H=1 integral quotient/first persistence formula.

Next: the full low-height persistence beyond H=3, and the first higher-degree groups of H=1 beyond this relative two-cell calculation. No claim about general sublevel connectivity, absolute shtukas, or major open conjectures.
