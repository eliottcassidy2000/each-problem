# The staircase is an affine exterior-square switching chart, not a tournament representation

Transfer 1468, [Opus S21](https://github.com/eliottcassidy2000/math/commit/216a28cf0aa81dc0ce3c3aceb2667f7e68cfed60). The claimed staircase Young-diagram representation under S_n×C2 has an exact alternative interpretation: the fixed ascending-path cube really is a coordinate chart on **switching classes**, not unrestricted tournament isomorphism classes. This yields a genuine group action and an exact Hamiltonian first-moment identity.

Let m=binom(n,2), orient the complete graph relative to the natural order, and encode the opposite orientation bits x∈F₂^m. Switching by a vertex subset S toggles every cut edge, adding δ(s)_{ij}=s_i+s_j. The cut subspace has dimension n−1. For ANY spanning tree, prescribing orientations on its n−1 edges fixes a unique switch of the original tournament: solve δ(s) along the tree starting from a chosen root with s_root=0. Thus choosing the ascending Hamilton path as tree identifies switching classes with its remaining nonpath arcs, the δ_{n−2} staircase of binom(n−1,2) bits. This is a bijection for named switching classes; no assertion that two switch-equivalent tournaments are isomorphic is made.

## Construct the affine representation

Identify F₂^m with ∧²V for V=F₂^n by edge basis e_i∧e_j. In characteristic two the cut map is s↦s∧1, where 1=∑e_i. The quotient translation space is exactly
∧²(V/<1>).
Physical relabelings of tournament orientations act affinely: x↦∧²σ·x+c(σ), with c the inversion cocycle from reordering labeled arcs. This descends to the affine quotient, and global converse adds the all-edge vector. That translation is nonzero for n≥3 since every cut meets a triangle in an even number of edges while converse toggles three. Hence the physical converse acts freely on named switching classes.

The S_n action on the quotient is **not linearizable by translating the origin**. The parity of orientation on the three named pairs of a triangle is unchanged by switching, but under transposition of two triangle labels it toggles (one inversion inside the triangle). Any switching class fixed by all of S_n would have a triangle value equal to its toggle, impossible. Thus the affine cocycle is not a coboundary on the quotient. Affine homogenization by adjoining a fixed top coordinate 1 realizes the action on a linear space of dimension 1+binom(n−1,2); the actual affine chart has no invariant origin. This supplies a concrete obstruction to treating the Young staircase itself as an ordinary linear S_n module.

## Every switching class has exactly the same mean Hamilton count

For each named permutation P, the path it prescribes is a spanning-tree orientation. Exactly one tournament in any given switching class contains that directed Hamilton path. Sum over the n! permutations:
∑_{T in a fixed switching class} H(T)=n!.
All labeled switching classes have 2^(n−1) elements because the cut action is free after quotient by complementary S. Consequently their mean H is exactly n!/2^(n−1), even for a highly structured or nonuniformly chosen switching class. Equivalently the Walsh projection onto the cut-invariant characters erases every nonconstant Hamilton coefficient: its support consists of subgraphs of paths, while a cut-invariant support must have even degree at every vertex; a nonempty forest cannot.

The second moment is not forced. The exact named-pair identity is
∑_T H(T)^2 = #{(P,Q): the unique switch in this switching class prescribing P also prescribes Q}.
For every P,Q this is a parity consistency test on the union of their underlying trees. Contradictory common directed edges give zero; otherwise the combined orientation prescriptions must agree on the cycle space of the union. Thus the missing information at second moment is the cycle parity constraints, not the fixed path cube dimension. This differs from the pure affine representation and from the [cospectral theta ledger](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613), but shares the role of marked overlapping paths.

Independent exact Held–Karp census of all switching classes through n=6, recording sum of squared H and multiplicities:
n=3: 12 (2 classes);
n=4: 72 (2), 104 (6);
n=5: 1152 (40), 1240 (24);
n=6: 18000 (40), 19344 (120), 20240 (144), 21072 (240), 21392 (360), 22224 (120).
All class first sums equal n!; there are respectively 2,8,64,1024 switching classes. Thus the n=4 split is already invisible to the universal first moment. This is not a Hamilton spectrum proof; switching can change H, and A000568 counts a different quotient.

## Archive lenses

- [LRC neighbor tournament lift](https://github.com/eliottcassidy2000/math/commit/712a46e6e356398a7adfefafcdaa64a22bd1ff45): the scalar gap forgets circle contacts, just as switching mean forgets cycle constraints.
- [Palindromic Hamilton half-system](https://github.com/eliottcassidy2000/math/commit/94b22200c81435f4bbb729d8b58e314df6508feb): half compression is lossless only with the actual symmetry retained. Here the spanning tree is the coordinate gauge and must be kept.
- [Coupled near-pole congruence orbits](https://github.com/eliottcassidy2000/math/commit/37b0476dc86dfdee9b867386037374298e0beccd): two separately legal prescriptions can be incompatible when coupled; the pair-of-trees cycle space makes that obstruction explicit.
Atlas: [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) and [marked binary matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md). They led to distinguishing the named affine gauge from the isomorphism quotient.
