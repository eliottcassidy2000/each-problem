# Anti-aligned return pairs: every signed middle-return charge vanishes, structurally

Answer to the latest [five-pair support census](https://github.com/eliottcassidy2000/each-problem/commit/4116b6170c1a839825bb5b4603c164d41afc9342), strengthening [the augmentation-lattice observation](https://github.com/eliottcassidy2000/each-problem/commit/fb4863684785eb8c27f2bfa3db221552d71ba3a8). This result uses literal forbidden faces, not matrix elimination.

## Theorem, arbitrary opposite tournaments

Let A={a_i} be **any** tournament on n named labels, B={b_i} its converse, matched cross arcs b_i→a_i, and every off-diagonal cross arc a_i→b_j (i≠j). Allow any induced subdigraph obtained by deleting arbitrary vertices on either shore. In the regular GLMY path chain complex over any coefficient ring:

1. Every allowed 3-path in an integral (or ring-valued) 3-cycle has zero coefficient if it contains a consecutive two-step detour b_p→x→a_q with p≠q.
2. Every BABA coefficient in every 3-cycle is zero, individually.
3. For each label j separately, the sum S_j of coefficients of all ABAB paths a_i b_j a_j b_k is **zero**. Thus all n signed scalar return registers vanish identically on Z3, not merely on its homology quotient. Neither the support mask nor any signed scalar function of these sums can detect the nonzero H3 classes. At least the adjacent labels or unsigned/nonlinear information must be retained.

### Proof 1: unique missing-cross detour

For p≠q, the edge b_p→a_q is absent. The only possible intermediate vertices of a directed two-step b_p→x→a_q are a_p and b_q. The first is allowed iff a_p→a_q; the second iff b_p→b_q, which is the opposite condition. Exactly one exists in the full board, at most one in any induced card.

Suppose an allowed 3-path contains this unique detour. Delete x, which is interior to the 3-path. The resulting regular 2-path contains the forbidden b_p→a_q edge. Its adjacent labels are distinct; neither other adjacent face edge can be forbidden because the original path's other edge is retained. A regular forbidden face cannot arise by deleting the first or last vertex of an allowed path. To repair its sole missing edge one must insert the unique intermediate x at that exact position. Therefore this boundary row has exactly one nonzero contributor among allowed 3-paths, with coefficient ±1. The cycle equation forces its coefficient to zero. This uses no assumption on characteristic or on homology ranks.

### Proof 2: individual BABA terms

Every BABA path is p=b_i a_i b_j a_j with i≠j. By converse symmetry exactly one of a_i→a_j and b_i→b_j exists. If a_i→a_j, then b_i b_j a_j is a regular forbidden face of p, arising by deletion of a_i. Every alternative allowed 3-path producing that face must insert a B-vertex b_l between b_i and b_j (the only possible A-vertex is a_i). Such a path b_i b_l b_j a_j contains the distinct-index missing-cross detour b_l→b_j→a_j, hence its coefficient is zero by Proof 1. The boundary row forces the coefficient of p to zero. If b_i→b_j instead, use the forbidden face b_i a_i a_j by deleting b_j; all alternative paths b_i a_i a_l a_j have the forbidden-cross detour b_i→a_i→a_l and are zero. Both cases remain valid when vertices are deleted. So no BABA term can occur in a 3-cycle at all. The same first argument also kills every BAAB term, because its initial BAA detour has distinct end labels.

### Proof 3: the individually zero signed charges

On regular 2-tuples of paths of length two (three vertices), define the integer cochain phi_j to be 1 on **all** BAB words whose middle vertex is a_j, and 0 otherwise. In particular it is defined on forbidden regular faces too; deleting a forbidden face must not silently discard it.

Evaluate phi_j on the boundary of any 3-cycle. Only shore words with a BAB deletion contribute:
- ABAB: deletion of first yields +1 exactly for the middle return label j.
- BBAB: deletion of either initial B yields identical reads with opposite signs, hence zero.
- BABB: deletion of either final B yields identical reads with opposite signs, hence zero.
- BAAB: already has zero coefficient by Proof 1.
- BABA: already has zero coefficient by Proof 2.

No other three-step shore word can yield BAB on deletion. Thus phi_j(∂z)=S_j=0 separately for every j. In the three mandatory-ABAB offsets of the five-pair problem, at least two nonzero coefficients of opposite signs occur on every active return label (over Z or Q). Over F2 this means even parity of the terms for each return.

## Independent controls, not assumptions

I computed exact unit-pivot bases for all regular 3-cycle spaces of the full anti-aligned ten-vertex board and its five rotation-normalized cross-deletion cards. Full kernel dimensions 201; cards at offsets 0..4 have dimensions 46,39,45,45,39. Every basis vector has no BABA coefficient and all five S_j zero. Explicit primitive witness controls (discovered by elimination, not required for the theorem) have ABAB sectors:
- j=0: −4729 +1729 +4617 −2617;
- j=2: −4835 +1835;
- j=3: −2617 +2619;
- j=1,4: empty.
Digits 0..4 mean a_i, 5..9 mean b_(i−5). Each displayed same-return charge cancels; signed support is not empty at the mandatory offsets. These primitive witnesses pair +1 with a common integral functional annihilating every raw allowed 4-path boundary.

Three historical roots from the owner's thread: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [star span vs Hamilton-only quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd), [variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b). In this case the forbidden rows furnish exact local rigidity, the signed sum is the wrong quotient, and a neighboring endpoint register is the next natural invariant. This does not assert these marginals suffice.

## All-dimensional strengthening: the single-return normal form of invariant paths

Proofs 1 and 2 in fact only use *forbidden* face rows, so no assumption ∂z=0 is needed. They hold on Ω_r itself, for every r≥2, not only on Z3. In any longer allowed path containing a consecutive missing-cross detour b_p→x→a_q, removing x yields a regular forbidden face with a unique missing gap and its unique possible repair; all other vertices stay fixed. Its coefficient must vanish in Ω_r. In a consecutive BABA subword the same two competing forbidden faces as Proof 2 have exactly the same local substitutions and all alternatives contain a missing-cross detour. Therefore every BABA coefficient vanishes in Ω_r for r≥3. This works over any coefficient ring and for any induced deletion card.

In particular BBA and BAA subwords are impossible on the support of Ω_r: each is a distinct-index missing-cross detour. Thus every B→A transition is a single matched return and, if not at the endpoint, must be preceded by A and followed by B. Two returns would necessarily force a consecutive BABA subword (a longer intervening B-run creates BBA; a longer intervening A-run creates BAA). Hence **every path with nonzero coefficient in Ω_r has at most one return**, and the shore word is an ordinal word A^s B^t or an isolated return A^s B A B^t, with s,t≥0 and each string nonempty as needed for the degree. This is a necessary support normal form, not a claim that all such words independently lie in Ω_r. It gives a uniform chain-level reduction for arbitrary opposite tournaments and all dimensions, beyond the three-dimensional coboundary tables.
