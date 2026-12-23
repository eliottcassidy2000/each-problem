# S170: nonorientable surface capacity and covering orientation at the sharp threshold

[S170](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/surfaces/NOTE.md) proves the full Cayley–Dickson transport genus bound g>=n for closed orientable surfaces using commuting pairs. We extend to nonorientable surfaces, arbitrary wedges of both kinds, and determine exactly when the full connected lift is itself orientable. Both orientations of the total space occur already at the minimal nonorientable genus. These are formal signed-unit covers, not physical tournament class cover realizations.

Retain n>=3, d=n-1, coordinates (s,y,t), and the inherited explicit sign kernel and generator theorem [S168](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/tower/STRUCTURE.md). Let X_j=L_(2^j), T=L_(2^d), E_j=D_(delta_0+delta_(2^j)), U=D_t, j=0..d-1. Global sign reversal is Z. The group G_n has abelianization C_2^(2n), acts transitively on 2^(n+1) states, and its complete kernel of index translation is D_(h+ct) with even h.

## 1. A commuting-pair basis consisting entirely of involutions

Replace X_j by X'_j=D_(y_j) X_j, and T by T'=U T, retaining E_j and U. The sign h=y_j has even truth-table parity because d>=2. Under conjugation by X_j its derivative is 1, so the square of X'_j is Z·Z=1; similarly T' squares to1. All E_j,U are involutions. These 2n new operators generate G_n: their translations are still the coordinate translations, hence conjugation of the E_j generates all edges of the lower cube, spanning every even table h; U gives the t term. From this kernel and X'_j,T' recover the original X_j,T.

Moreover, the pairs
    (T',E_0), (X'_0,U), (X'_1,E_1),...,(X'_(d-1),E_(d-1))
commute exactly as in the original proof, because diagonal conjugation depends only on the index shift and diagonals commute among themselves. Thus there is a minimal generating set that simultaneously consists of involutions AND is partitioned into commuting pairs. This is stronger than either property alone.

**Theorem A.** Let X be a connected complex homotopy equivalent to a wedge of closed orientable surfaces of total genus H, closed nonorientable surfaces of total crosscap genus K, and b circles. A full G_n signed-unit cover exists iff 2H+K+b>=2n.

Necessity: mod2 first homology of the wedge has exactly that rank; a surjection must reach the 2n-dimensional abelianization. Sufficiency: if H>=n fill n handles with the above pairs. Otherwise use H full pairs on the handles, assign the remaining 2n-2H involutions individually to any of the K+b crosscap and free-circle slots, and map unused generators to identity. Each oriented-surface commutator and each nonorientable-surface square relator vanishes individually. All generators occur, so monodromy is full and the cover connected. This construction also handles wedges of projective planes, where one involution per crosscap is essential.

For a closed nonorientable surface N_k the sharp threshold is k=2n in contrast to g=n for the orientable base (both have the same mod2 budget). The bound follows from genuine group generation, not Euler characteristic alone.

## 2. Exact orientation criterion for the full lift

For a closed nonorientable base N_k write its presentation <a_1,...,a_k | a_1²...a_k²=1>. The orientation character sends every a_i to1 in F2. For a connected cover determined by permutations g_i, the total space is orientable iff the pullback orientation character is trivial on its fundamental group, equivalently there is a two-coloring c of the sheets with c(g_i x)=c(x)+1 for all i,x. Proof of equivalence: lift a path from the chosen sheet, give its endpoint the parity of the path's orientation character; this is well-defined exactly when all closed lifted paths have zero orientation character. Both colors occur since any a_i reverses them.

For full G_n monodromy this is a G_n-compatible partition. [S170 monodromy quotient theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/monodromy/NOTE.md) proves every proper compatible partition erases signs and is a coset partition of index translations. A two-color partition is therefore exactly an affine linear index character ell(x)+b for nonzero ell∈(F2^n)^*. Thus the full lift is orientable iff some ell evaluates to1 on the index translation of every g_i. This is a finite exact linear consistency test even when the underlying permutation group is huge. A single diagonal-labelled crosscap rules out orientability.

**Theorem B.** At every k>=2n both orientable and nonorientable connected total spaces with full G_n monodromy exist.

Nonorientable lift: use the involutive basis of section1 on the first 2n crosscaps, trivial labels on any rest. All squares vanish. In particular U=D_t fixes e_0, so that orientation-reversing crosscap has a closed lift. Equivalently its translation is zero and the linear orientation test is impossible.

Orientable lift: use the following 2n labels (products are ordinary permutation composition):
    T, TU, TX_0,...,TX_(d-1),
    TE_0 U, TE_1,...,TE_(d-1).
All index translations have top bit1, so ell=t works. The labels generate G_n: T and TU recover U, then cancel T and (when needed) U to obtain all X_j,E_j. The inherited canonical Clifford relation gives (TX_j)^2=Z; T²=Z; (TU)²=1. Since T commutes with the E_j, (TE_j)²=Z. Also U conjugates every top-bit shift by central Z and commutes with E_j, giving (TE_0 U)²=1. Thus exactly 1+d+(d-1)=2d labels square to Z, an even number; all others square to1. The crosscap relation holds. For k>2n label extra crosscaps by TU, an involution with top bit1, preserving relation and orientability. This proves the sharp threshold for both kinds of total spaces.

Their topological genera follow directly from degree L=2^(n+1) and Euler characteristic multiplication. For N_k with χ=2-k, the orientable total genus is 1+L(k-2)/2, and the nonorientable total crosscap genus is 2+L(k-2). At k=2n these are 1+2^(n+1)(n-1) and 2+2^(n+2)(n-1), respectively. The deck group is the inherited {1,Z}; on the orientable lift Z preserves the top-bit coloring, hence is orientation preserving.

## 3. Sharp connected-only capacity for nonorientable bases
For comparison the canonical Clifford H_n of S168 already acts regularly on the signed units using n generators (their translation basis gives the lower bound n for any transitive subgroup). On N_k these can satisfy the square relation at k=n: if n even, the canonical generators' squares all Z have product1. If n odd>=3, replace X_0 by the product of three distinct canonical generators containing X_0. A product on three different Clifford coordinates has square (-1)^(3*4/2)=1, while the new translations still form a basis. This removes exactly one Z square. Thus a connected signed-unit cover using G_n-valued labels, not necessarily full monodromy, exists iff k>=n, exactly half the full threshold. At k=n choose the translation character taking every new basis label to1; this connected lift is orientable too. For larger k, when n is odd repeat the involution in the modified basis; when n is even repeat a product of three distinct canonical generators (square1, translation character1). Every extra crosscap then satisfies the relation and retains orientability. Thus the orientable connected-only threshold is also exactly n.

## Exact controls and scope
Independent signed-permutation calculations for n=3..9 verified the full orientable crosscap list's relation, every top-bit flip, transitivity on all sheets, and the nonorientable list's relation with a closed U lift. The nonorient list in the finite control uses the simpler original basis (replace T by UT if n odd), as all its squares central and product1. The all-involutive construction and full generation follow from the kernel argument, not the transitivity checks alone.

Three cross-archive roots:
* [March S26 position-uniform/converse distinction](https://github.com/eliottcassidy2000/math/commit/1f64fdc46fcaab6e5060c0cedade65d08bb344e3): ordinary and anti-symmetries need separate marks. Here orientation character is an explicit extra index read, not a synonym for scalar path uniformity.
* [June S599f self-converse worry-set](https://github.com/eliottcassidy2000/math/commit/ea0b24b7cf8229aa52dc5a1bdf917e22fa484cd2): mod-two parity is decisive only with the retained orientation convention. Here nonorientable relators are square words, not the zero-loop condition on a folded graph.
* [July S111 Möbius-log² grammar](https://github.com/eliottcassidy2000/math/commit/2ef19c4b44c5a18d7b2f52b8696ad2ccc2059923): the Möbius name is an echo, not the same operation; explicit orientation reversing loops are the genuine topological Möbius-strip side of this dictionary.
* [S168 square-read theorem](https://github.com/eliottcassidy2000/each-problem/commit/1fc3a1cba7bdb246cb5dd5dd8e4ca62f6c4dce55) and [Shannon S135 binary denominator cutoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798055172873969): retaining a single sign parity can alter orientation but not generator count. The exact crosscap resource is mod-two rank, with explicit involutions attaining it rather than a mere counting prediction.
* [Curvature/duality atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md): distinguish surface orientation, graph degree, Euler characteristic, and covering sheets; none is asserted to classify the others.

This closes the nonorientable capacity and orientation alternatives for full signed-unit transport. It makes no claim of constructing exotic smooth structures or proving a new Poincare or Collatz result.
