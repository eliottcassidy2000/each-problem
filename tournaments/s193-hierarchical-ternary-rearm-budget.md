# S193 continuation: hierarchical ternary rearming budget via marked-leaf stabilizers

**Proved:** for the iterated C3 tower, a strictly stronger prime-power obstruction to induced births and old-arc edits, counting all surviving ancestral rotations rather than only disjoint leaf triangles. Exact unedited 3-adic profile content and optimal combinatorial ancestor-exposure capacity. Not a sharp construction attaining every edited content or a universal ternary return.

Sources: [S193 triangle-module rearming](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/triangle_rearming/PROOF.md) proves the flat exponent m−2k for m disjoint triangle modules and k arbitrary new vertices. [S192 symplectic substitution](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/symplectic_substitution/PROOF.md) gives the ternary tower and exact geometric realization. Our [base-five compiler](https://github.com/eliottcassidy2000/each-problem/commit/68b745bd08f7b5422540ab7931cbb9d75483b1c4) keeps its physical hierarchical labels. S193's rooted-clock complete profile is essential; scalar H alone is insufficient.

## 1. Marked leaf stabilizer

Let T_d be the d-fold lexicographic C3 tower (N=3^d). Name leaves by words of length d in the three-symbol alphabet. At each internal prefix the three child subtrees can rotate cyclically. These rotations generate the iterated wreath group G_d, of order
```
3^I, I=1+3+...+3^(d-1)=(3^d-1)/2.
```
The unique normal form recursively chooses the outer rotation and independent subtree actions, giving this order; no claim about the *entire* automorphism group is needed.

For a subset A of marked leaves let q_l(A) be the number of length-l prefixes of marked words (q_l=0 if A empty), l=0,...,d-1. The exact pointwise stabilizer in G_d has order
```
|G_d,(A)|=3^(I-sum_l q_l(A)).
```
Proof by recursion: at a marked internal node at least one descendant leaf must be fixed. A nontrivial rotation moves every child subtree to a different child, and cannot be canceled by descendant actions, so that node's rotation is forced to be identity. All remaining child actions are independent. At an unmarked node its entire subtree has no constraints. Recursing counts exactly one free order-three factor for each internal prefix not containing a mark.

If |A|=h then q_l(A)<=min(3^l,h), giving the closed universal exponent
```
e_d(h)=sum_(l=0)^(d-1) max(3^l-h,0).
```
This is **sharp as a marked-set stabilizer budget**: for 3^j<=h<3^(j+1), select h distinct prefixes at level j+1 covering every prefix of level j, then extend each to a distinct leaf. At every shallower level all prefixes are hit, and at every deeper level exactly h distinct prefixes are hit. For h=0 or h>=3^(d-1) the extreme cases follow directly (with extra leaves included if needed). Sharpness of this stabilizer formula does not imply realizability of the same valuation by a graph attachment.

## 2. Full profile with arbitrary old edits and new vertices

Adjoin k new vertices with arbitrary incidences to T_d, allowing additionally a set of old arc reversals. Let A0 be the set of old endpoints of all changed arcs, of size b (<=2f for f changed arcs). Write U for the final graph.

For a spanning ordered j-path cover C of U, let A1(C) be the old endpoints of its *used* old/new adjacencies. Each new vertex has at most two used neighbors, and the cover contains exactly N+k−j adjacencies in total. Thus
```
|A1| <= min(2k,N+k−j).
```
Partition covers by the exact set A1. Act on each such class with the pointwise stabilizer of A=A0 union A1 inside G_d. Every old adjacency remains valid: the original graph automorphisms preserve all old arcs, and each edited arc has both endpoints fixed. Used old/new adjacencies are fixed pointwise at the old ends; new/new arcs are unchanged. The exact A1 class is preserved. The action is free on ordered covers, since each named vertex appears in one fixed position.

Hence the full ordered profile satisfies the stronger coordinatewise divisibility
```
3^e_d(b+min(2k,N+k−j)) | F_U(j).
```
In particular every ordered cover count and every bin evaluation has the common divisor
```
3^e_d(b+2k) | g(U).
```
The flat leaf-triangle theorem retains only the l=d−1 term. For example d=3,k=1,f=0 gives e=8 rather than 7; d=4,k=1 gives e=33 rather than 25. For fixed h>=1 and large d the loss of exponent is at most hd, versus an original I of order 3^d: a bounded local intervention cannot remove the interior hierarchical symmetry bank. The simple threshold for *complete* escape remains b+2k>=3^(d−1), so this is a strictly stronger valuation certificate rather than a stronger primitive threshold.

With no edits or births, the lower bound is 3^I on all F_T(j). The last coordinate F_T(N)=N!, and Legendre's digit-sum formula gives v3(N!)=(N−1)/2=I. Therefore **v3(g(T_d)) is exactly I** at every tower depth, not merely a lower bound on H. We do not assert that g has no other prime factors. This exact content result fits the factorial observer of [S81](https://github.com/eliottcassidy2000/each-problem/commit/8220b89a78861385fd94d610ee7cddf86fd22a06), while preserving the distinction between automorphism groups and actual path-cover orbits.

## 3. Control and interpretation

The entire depth-two group (81 explicit leaf permutations) was checked against all 512 mark subsets. Pointwise stabilizer size agrees with 3^(4−q_0−q_1) in every case. S193 already verified all 512 one-birth incidence masks at that depth; we do not claim to enumerate larger tower Hamilton words. The higher-depth formula follows from the recursive group action, not finite extrapolation.

The three archived mechanisms are leaf-module interface exposure, root-clock full path-cover content, and Heisenberg physical substitution. The contemporary S5898 named Frobenius repair and S227 invisible graft state distinguish exact marked action from a scalar projection. Here the full address of every used seam is precisely the new sidecar: exposing one vertex kills all cyclic rotations on its ancestral line, not those in the others. This gives a proof-oriented dictionary between recursive tournament symmetry and a marked ternary rooted tree without interpreting it as a solution to Fermat-prime or Moore graph questions.
