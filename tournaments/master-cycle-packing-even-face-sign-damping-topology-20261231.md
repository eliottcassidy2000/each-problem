# S5 transfer: alternating-color permanent/determinant faces, and an actual sign-damping reversal

Source [monad-explorer June 15 S5](https://github.com/eliottcassidy2000/math/commit/f71cfd1dad71ebae6e9678a4063a6a3ef8dfe603) asks for the combinatorial meaning of even/all faces of the master packing polynomial, sign-damping, and topology of the odd-cycle independence complex. The earlier [all-order support-graded skeleton](https://github.com/eliottcassidy2000/proven-conjectures/commit/e02de2b5d7eced2a1005ba7dc9967a1da904886c) already handles the n12 refinement, while [the exact coarse fugacity rank](https://github.com/eliottcassidy2000/proven-conjectures/commit/c0214a07e8e02e8ff376265127222b8de472fd60) distinguishes fixed evaluations. Here are complementary exact face interpretations and actual cospectral topological witnesses.

Let Φ(y) be the multivariate directed simple-cycle packing polynomial. Define I_odd(x), I_even(x), I_all(x) by allowing respectively odd, even or all lengths and weighting each cycle x. All packings consist of disjoint cycles, not closed walks.

## 1. The all-length face is an alpha-permanent; the even face counts alternating two-color cycle covers

For nonzero x define the alpha-permanent per_x(B)=Σ_{π} x^(number of all cycles of π) prod_i B_(i,π(i)). Then exactly
```
I_all(x)=per_x(A+I/x).
```
A fixed point has weight x·(1/x)=1, all nontrivial cycles contribute x. Zero diagonal of A and no two-cycles in a tournament ensure precisely the allowed packings. For a positive integer x this counts x-color choices independently per directed cycle, or x ordered disjoint directed permutation subgraphs, with unused vertices uncolored. The polynomial extends to x=0 by I(0)=1. At x=2 this is a concrete permanent-type count, not a new Hamilton-path formula.

An even directed cycle has exactly two alternating two-colorings of its vertices. Thus at x=2 the even face counts disjoint red/blue sets R,B of equal cardinality k, plus a bijective directed matching red→blue and another blue→red, with all remaining vertices unused:
```
I_even(2)=Σ_{R∩B=empty, |R|=|B|} per(A_RB) per(A_BR).
```
Each pair of matchings decomposes into vertex-disjoint even directed cycles; conversely an even packing gives 2^c colorings for c cycles. Use the same fixed order of labels in each submatrix.

**Signed alternating face:** replace permanents by determinants:
```
I_even(−2)=Σ_{R∩B=empty, |R|=|B|=k} (−1)^k det(A_RB) det(A_BR),
```
where the sum ranges over all k≥0. The composition of the two bijections on the k red sites has c cycles and sign (−1)^(k−c), so multiplying by (−1)^k gives (−1)^c, while alternating colors still contribute 2^c. This is exact, including empty packing weight1. In a tournament A_BR=J−A_RB^T. Writing M=A_RB, the matrix determinant lemma (valid with adjugate without invertibility) gives
```
(−1)^k det(M)det(J−M^T)
= det(M)^2 − det(M)·1^T adj(M)1
```
for k≥1. This yields a signed cut-minor interpretation of the even face, with an explicit rank-one correction; it does not turn the unsigned face into a determinant.

## 2. Exactly which fugacities are spectral in these three one-variable faces?

There is one important qualification to the archive's statement that every signed face first turns nonspectral at n=6. The all-length signed specialization I_all(−1)=det(I−A) is spectral at ALL orders, by the same Sachs expansion. At x=0 all three faces are constant.

At n≤5 all packs contain at most one cycle; c3,c4,c5 are spectral by the corresponding trace divided by length (no repeated-vertex closed walk below length6). At n6 the explicit [unit pair](https://github.com/eliottcassidy2000/proven-conjectures/commit/c0214a07e8e02e8ff376265127222b8de472fd60) masks76,83 has c6 difference1 and D33 difference1, all c3,c4,c5 equal. Therefore its differences in the three faces are x² for odd, x for even, and x+x² for all. Padding by ordered singletons preserves these exact differences and spectrum. Thus over real or complex fugacity:
- n≥6: odd face and even face are spectral functions ONLY at x=0;
- n≥6: all face is spectral exactly at x=0 and x=−1.
There is no other universal spectral fugacity, although exceptional individual fiber collisions can occur. This classification does not count how many distinct cospectral classes split at a fixed x.

## 3. Sign-damping is not even a set inclusion on actual cospectral fibers

Mask convention: lexicographic i<j pairs, bit1 denotes i→j. At order8 the following two boards are both strongly connected:
```
mask 242274136: I_odd(x)=1+161x+50x², H=523, I_odd(−1)=−110
mask  31943475: I_odd(x)=1+157x+52x², H=523, I_odd(−1)=−104
common traces k=2..8: (0,54,148,310,1308,4886,14468).
```
Thus these are adjacency-cospectral and have exactly the same Hamilton height, but the signed face **does** split them. This refutes the implication that every signed split is also an unsigned-H split. It does not refute the empirical total-number inequality in a particular census. Their complexes K=Ind(Ω_odd) have reduced Euler characteristics −I_odd(−1), respectively110 and104, and therefore are not homotopy equivalent. In particular even adjacency spectrum plus H does not determine packing-complex topology, on strong boards of order8.

Conversely at n=7 masks222050 and1148324 have common traces k=2..7=(0,30,60,90,360,1078) and I=1+36x+6x²,1+37x+7x². Their H values97,103 split, while I(−1)=−29 is the same. Both directed relationships occur. Padding singletons extends the first pair to every n>=8 and the second to every n>=7. Ordinal join of the first pair with h identical B5 blocks (below) multiplies the signed gap by 3^h while keeping H equal, so sign-damping inclusion cannot be recovered at larger orders by allowing only small signed differences. Joining the second with triangle blocks keeps signed values equal and multiplies the H gap by3^h. These are exact actual pairs, not formal linear combinations of difference vectors. Strong connectivity is asserted only for the original eight-site pair, not the ordinal inflations.

The pairs were independently obtained by exact trace-key and evaluation collisions and checked by direct cycle-support packing and Hamilton-path DP. No assertion is made that n=8 is the first possible failure; the n7 search did not certify absence.

## 4. Explicit homotopy families of odd-cycle packing complexes

For l>=3 let B_l be the transitive l-board with only last→first flipped. Every cycle shares that single backward arc. The number of odd cycles is Σ_{odd j>=3}binom(l−2,j−2)=2^(l−3). Thus Ind(Ω_odd(B_l)) is precisely a discrete set of 2^(l−3) vertices. For l>=4 this is noncontractible despite B_l being itself strongly connected. In particular B4 gives S^0 and B5 has I_odd(x)=1+4x.

For an ordinal join of k such boards, all cycles stay within one block, and the independence complex is the simplicial join of their discrete complexes. For l_i>=4 this is homotopy equivalent to a wedge of
```
prod_i (2^(l_i−3)−1)
```
spheres of dimension k−1. This uses the standard join/suspension homotopy rule for nonempty pointed finite CW complexes, or the elementary induction that joining with m discrete vertices is the union of m cones on the previous complex glued along its common base, yielding m−1 copies of its suspension up to homotopy. In particular k copies of B4 realize the sphere S^(k−1) exactly as a simplicial join of S^0, for every k>=1. Choosing a B3 gives a cone instead. This supplies exact all-dimensional packing-complex topology and shows why one Euler evaluation is a coarse observation. It does not identify that complex with tournament path homology.

All interpretations are for named disjoint cycle packings and explicit polynomial evaluations. The results do not assert sign-damping in distribution, spectral completeness of the master polynomial, or a global Hamilton-extremal theorem.
