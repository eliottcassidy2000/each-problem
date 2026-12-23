# S116 — Exterior quotient of extreme-Walsh units: 64 masks, then a nonsplit seam
2026-12-23 · Gauss 28/5415 · elementary all-degree proof and exact finite orbit census

[S116 arithmetic shadow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/arithmetic/ARITHMETIC_SHADOW.md) proves the extreme-Walsh subgroup H_d inside the binary convolution units, with index 2^(2^d−2d−2). Here we identify that quotient as a canonical filtered GL_d(2)-module. The first nontrivial quotient has exactly the six free arc bits of a path-marked 5-tournament. The next dimension has a genuinely nonsplit extension, with exactly 19 GL-orbits instead of the three alternating-rank types of the first quotient. This is a marked binary group-algebra dictionary, not an unlabeled tournament orbit classification.

## 1. Silhouette as a truncated exterior tower

Let V=F2^d, B=F2[V] with basis E_v and augmentation ideal I. In any basis e_i of V put y_i=1+E_(e_i). Then B=F2[y_1,…,y_d]/(y_i²); I^k is spanned by squarefree monomials of degree at least k. GL(V) acts by transporting E_v, and its associated graded is the ordinary exterior algebra: I^k/I^(k+1) ≅ Λ^k V.

The map U=B^×→I/I², f↦f−1, is a group homomorphism whose restriction to the translation units E_v is the canonical isomorphism to V. Thus every unit has unique form E_v(1+a), a∈I², and this splitting is GL-equivariant. The affine truth-table subspace in S116 is exactly I^(d−1): the product of all y_i except one is the coefficient indicator of the corresponding coordinate hyperplane, and the product of all is the constant-one function. Consequently the archived H_d is exactly V·(1+I^(d−1)). For d≥3,

    U/H_d ≅ (1+I²)/(1+I^(d−1)).

All are elementary abelian under multiplication. Filter the quotient by the images of U_k=1+I^k. The successive nonzero grades are precisely Λ²V,…,Λ^(d−2)V. Their dimensions sum to 2^d−2d−2, explaining the old index structurally, not merely by a count.

## 2. Every adjacent exterior seam is nonsplit

For 1≤k≤d−2 consider the sequence of GL(V)-modules
    0 → Λ^(k+1)V → I^k/I^(k+2) → Λ^k V → 0.
It never splits.

Take the plane P spanned by e_1,…,e_k. Its decomposable volume ω=e_1∧…∧e_k is fixed by the stabilizer of P. Its lift y_1…y_k is also fixed, because it is Σ_(v∈P) E_v. There is NO nonzero stabilizer-fixed vector in Λ^(k+1)V: each (k+1)-subset S contains some index i outside P, and omits some j since k+1<d. The transvection e_i↦e_i+e_j preserves P. In the wedge difference, the coefficient at S with i replaced by j equals exactly the original coefficient at S, as the replacement operation is injective on affected subsets. Thus every coefficient of an invariant vector is zero.

Every equivariant section must therefore send ω to the *unique* invariant lift y_1…y_k, and do the same for every decomposable volume by transitivity. But with R=y_1…y_(k−1),
    R y_(e_k+e_(k+1)) = R y_k + R y_(k+1) + R y_k y_(k+1).
The first two terms are the required linear sum, and the last survives in I^(k+1)/I^(k+2), a contradiction. This proves nonsplitting uniformly.

For k≥2 multiplication of units modulo U_(k+2) reduces to addition of monomials (2k≥k+2). The very same proof shows every adjacent extension U_k/U_(k+2) is nonsplit, k=2,…,d−3 inside the extreme-Walsh quotient. The k=1 additive argument does NOT contradict the earlier equivariant group section of U→V: the degree-two product term is then retained, and translation units are multiplicative.

Hence the filtration's exterior grades cannot be replaced by an equivariant independent register of all their values. At d5 the first lost gluing already appears between the two ten-bit grades. This is a concrete finite algebra example of a genuinely coupled chart register, not a global shtuka.

## 3. The 64-bit-pattern dictionary at d4

At d4 U/H_4≅Λ²F2⁴, a six-dimensional binary vector space. Label its six coordinates by pairs of four vertices. Equivalently, in a labelled 5-tournament with fixed Hamilton path 1→2→3→4→5, free arcs (i,j), j≥i+2, correspond bijectively to pairs (i,j−1) of four labels. This identifies the 64 marked path-compatible tilings with the quotient as a set of bits relative to a fixed orientation convention.

Under the full GL4(2) coordinate action there are exactly three orbits, alternating ranks 0,2,4: sizes 1,35,28. Rank two corresponds to a two-plane (unique nonzero determinant over F2), counted by the Gaussian binomial [4 choose 2]_2=35; all remaining nonzero alternating matrices have rank four. This larger coordinate action need not be physical relabeling of tournament vertices, and the classification is not the merged 10-isomorphism-class tournament metagraph.

Exact audit of all 32,768 odd truth tables on 16 labels: transform coefficients by the upper subset zeta transform to y variables, remove the unique degree-one translation, and read degree two. Each of the 64 masks has exactly 512 preimages, equal to |H_4|.

## 4. The next quotient has 19 rather than three coordinate orbits

At d5 the action on the 20-bit space of degrees 2 and 3 is computed directly using the substitutions y_i↦y_i+y_j+y_i y_j for transvections, and cyclic coordinate permutation. These two maps for i=1,j=2 and the 5-cycle generate GL5(2): conjugate along the cycle, then use elementary commutators along directed paths to obtain all transvections. Their action on the quotient is linear in the twenty coefficients but nontrivially mixes the two degrees.

The exact orbit census on all 2^20 states has 19 orbits; 3 over rank zero, 7 over rank two, 9 over rank four. The integer representatives use the following ordered monomial masks (bit i means the i-th mask); these are coefficient **representatives**, not natural tournament isomorphism labels:
    3, 5, 6, 9, 10, 12, 17, 18, 20, 24, 7, 11, 13, 14, 19, 21, 22, 25, 26, 28
| representative | degree-two rank | orbit size |
|---:|---:|---:|
| 0 | 0 | 1 |
| 1 | 2 | 155 |
| 3 | 2 | 1085 |
| 11 | 2 | 13020 |
| 12 | 4 | 8680 |
| 13 | 4 | 5208 |
| 75 | 2 | 13020 |
| 76 | 4 | 69440 |
| 77 | 4 | 208320 |
| 86 | 4 | 13888 |
| 87 | 4 | 208320 |
| 119 | 4 | 156240 |
| 507 | 2 | 52080 |
| 1024 | 0 | 155 |
| 1536 | 2 | 9920 |
| 1544 | 2 | 69440 |
| 1768 | 4 | 166656 |
| 1772 | 4 | 52080 |
| 20480 | 0 | 868 |

Each orbit size is a divisor of 9,999,360=|GL5(2)|; total exactly 1,048,576. Replay specification: for each unvisited bit vector apply coordinate rotation to every mask, and the transvection e1↦e1+e2: a monomial with label1 present and label2 absent adds its replacement monomial, and also adds the union monomial if its old degree was two. Other monomials stay unchanged. BFS by the two permutations; start in ascending integer order and record component size and rank of the first ten bits. This is a finite exact orbit enumeration, independent of the all-degree nonsplitting proof.

Additional direct transvection uniqueness controls: 4007 wedge monomials in 45 dimension/degree pairs through d=11. They confirm the stabilizer argument by checking injectivity of the explicitly chosen replacement.

## 5. Connections

- [Mixed cyclic exterior conductor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/erdos-poveda-mixed-cyclic-exterior-conductor-band-gaps.md): retraction conductor varies with named stabilizer. Here the failure is all adjacent exterior seams under GL, not a missing factor in a cyclic free action.
- [Golden-geodesic fivefold reverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/golden-geodesic-tournament-carrier-reverse-and-fivefold-optimum.md): old simplex stabilizer can obstruct equivariant readback. Here even a unique invariant lift of EACH decomposable volume does not combine linearly, exactly because of the degree-(k+1) correction.
- [Alternating block capacitated matching](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/hardy-crypto-note-019-alternating-block-capacitated-matching-rank.md): rank is a structural edge-port statistic. Here it gives precisely three coordinate types at d4 but not a complete mixed-degree read at d5.

Hardy S221's Rule184 tape [depth-vs-area theorem](https://github.com/eliottcassidy2000/each-problem/commit/3d1fc84cac64531e2bccabce23667d10a607ab1e) distinguishes how many boxes are present from how the named boxes propagate. Here the quotient dimension counts boxes, while the nonsplit GL extension identifies the actual propagation defect. No Collatz descent, Chan–Pak or absolute-shtuka resolution asserted.
