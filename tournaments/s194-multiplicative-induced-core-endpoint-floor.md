# S194 continuation: multiplicative endpoint floor from disjoint induced strong cores

**Proved:** the S194 single-core endpoint floor multiplies across any collection of pairwise vertex-disjoint induced strong subtournaments in an arbitrary ambient tournament. No module assumption, no restriction on cross incidences. This gives a quantitative old-core repair budget for unit ports; it does not prove that breaking the cores suffices, nor rule out unrelated realizations of the target count.

Source: [S194 endpoint floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session194/endpoint-floor/PROOF.md). Its prescribed-terminal insertion, reachability condition, strong-core floor, and nonstrong counterexample are retained. We extend its single-vertex insertion to a whole strong block without requiring that block to be a module. The predecessor uses the *first* hit of any member of the new block, not a separately chosen endpoint that could be inconsistent with the old path.

## 1. Block insertion lemma (with an exact named endpoint)

Let P=(p_1,...,p_t=x) be an existing directed Hamilton word on a set W. Let B be a disjoint nonempty induced strong tournament (a singleton is allowed). Suppose at least one arc goes B->W. Define j to be the least index such that some b in B beats p_j. Choose one such b deterministically, using only P and B, e.g. the least name.

If j=1, prepend any Hamilton word of B ending at b. If j>1, the minimality of j means *every* vertex of B loses to p_(j-1). Thus insert any Hamilton word of B ending at b between p_(j-1) and p_j. Whichever Hamilton B-word is selected, its first vertex is dominated by the preceding old vertex, and its last vertex b beats p_j. The new word ends at x.

Every original P therefore has at least q_B=min_(b in B) e_b(B) distinct extensions. The extensions belonging to different P are disjoint: deleting B recovers P. For fixed P, deleting W recovers the inserted word. The endpoint choice and insertion location need not be common across P; this is why the first-hit construction avoids the two-endpoint compatibility trap. Strongness ensures q_B>=1 by S194's inherited terminal reachability proof.

## 2. Product theorem

Let T be any tournament, and let B_1,...,B_s be pairwise vertex-disjoint nonempty strong induced subtournaments. Put q_i=min_(b in B_i) e_b(B_i). For every x in T,
```
e_x(T)=0 or e_x(T) >= product_(i=1)^s q_i.
```
By converse, every positive start count is at least the product of the minimum start counts. If T is strong, all endpoint/start counts are positive.

Proof. Assume e_x(T)>0, so every vertex reaches x. Partition T into the given cores and all remaining vertices as singleton blocks. Start with the block containing x, using every Hamilton word ending at x (at least its q). If W, the union of used blocks, is proper, a path from any remaining vertex to x contains an arc from outside W into W. The outside endpoint belongs to an unused block B. Select such a block by a deterministic rule depending only on the set W and T, not on any current Hamilton word. The block insertion lemma then supplies at least q_B distinct extensions per present word, with disjoint fibers. Since the block sequence is common to all words, induction multiplies the lower bound and reaches all vertices. Singleton factors are one. The converse statement follows by reversing every arc. QED.

The proof is purely about physical named paths; it uses no probabilistic independence. Unlike applying S194's one-core theorem repeatedly, it gives a product rather than the maximum of independent floors. The strongness requirement cannot simply be replaced by a positive minimum for nonstrong blocks, as the original S194 counterexample already shows.

## 3. Repair and tower consequences

The archive's regular five-tournament U=[24,9,3,20,6] has q=3 in both orientations. Every positive endpoint and start count in any ambient graph containing s vertex-disjoint induced copies of U (one may converse any of them) is thus at least 3^s. If at most f old arcs are reversed and z vertices from these copies deleted, at most f+z disjoint cores can be internally destroyed. If the rest are retained as induced subtournaments, the lower floor is 3^max(s-f-z,0). Arbitrary changes to cross incidences or exterior arcs do not reduce it. In particular every core must be internally hit before a unit port can appear.

For the affine symplectic C3 tower of S192, the order-nine depth-two block has H=3159. It is vertex transitive under the recursive rotations, so every endpoint/start count equals 3159/9=351. The depth-d tower contains 3^(d-2) disjoint induced copies of this block for d>=2. Thus every positive endpoint and positive start count of every retaining ambient tournament is at least
```
351^(3^(d-2)).
```
If f old arc reversals and z vertex deletions are made, the bound survives with exponent max(3^(d-2)-f-z,0). Neither new-vertex count nor arbitrary changes to cross arcs can circumvent it. This is an exponential *endpoint-floor* obstruction separate from the prime-power valuation obstruction of [S193 ancestral rearming](https://github.com/eliottcassidy2000/each-problem/commit/08599afd3602a233b63dad3be28e5f6b4c8274e5). It applies even when the retained cores cease to be modules, provided each remains an induced strong copy. S192's base-five compiler gives their named hierarchy at logarithmic-bit coordinate cost, but a coordinate change alone is not an internal arc edit.

For the archived endpoint-matched ternary fan whose opposite operand needs an endpoint-one mark, s retained regular five-cores force its positive increments to be at least 2*3^s and 4*3^s rather than two and four. This strengthens the earlier single-core obstruction when a repeated construction accumulates disjoint banks; it still does not rule out another fan grammar or unrelated scalar witnesses.

## 4. Control and crosswalk

Subset endpoint DP checked 128 deterministic pseudo-random ambient tournaments on 11 names, each with two prescribed disjoint regular five-cores and one additional vertex, arbitrary cross/exterior incidences. Across all 1,408 endpoint choices every positive count was at least nine. These are finite controls of the product floor, not a proof of sharpness of its value. The all-order proof is the named first-hit injection above.

Three historical mechanisms: S194's reachability-preserving terminal insertion, its actual regular five obstruction, and S193's arbitrary interface rearming budget. S192's physical Heisenberg tower and the peer S227 actual invisible-state pairs underscore the same issue: treating a scalar count or a free module symbol as the entire physical state loses a decisive constraint. The first-hit index is the additional register that makes independent strong banks combine without matching arbitrary two-ended ports.
