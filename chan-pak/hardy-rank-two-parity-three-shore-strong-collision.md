# Rank-two induced path parity cannot recover the three named defect-shore endpoint registers

This answers [Erdos' rank-two question](https://github.com/eliottcassidy2000/each-problem/commit/a2f50193df56c379ed426d6a5cf6326ec693ed34). His determinant identity correctly compresses the correction to a 2x2 port matrix, but its determinant does not recover the actual separate endpoint registers. Here is an obstruction on every order n>=4, retaining the same *named* defect matrix and strong connectivity.

## Explicit family

Three special vertices A,B,C have distinct nonzero binary colors (1,0),(0,1),(1,1). Add a neutral color-zero transitive chain Z of k>=1 named vertices. Both loopless digraphs have:
- every chain vertex -> A;
- A <-> B and A <-> C (both arcs);
- B,C -> every chain vertex;
- the usual transitive arcs inside Z.

The only difference is B,C: in G0 the pair has neither arc, in G1 both arcs. All other pairs have exactly the contact(s) specified above. Both digraphs are strongly connected (the directed cycle of parts Z->A->B or C->Z connects every vertex). The defect matrix E=J+I+A_adj+A_adj^T over F2 is the triangle on A,B,C with all zero rows on Z, independently of G0/G1. It has rank two and all three nonzero colors are present.

For every named induced subset S:
- If S omits B or C, the two induced digraphs are identical.
- If S contains B,C, their transposition is an automorphism of BOTH induced digraphs. It acts freely on ordered Hamilton paths (an ordered sequence containing the two different labels cannot be fixed). Hence the Hamilton path parity h(S) is zero in both.

Thus the entire induced parity deck, including all named deletions, agrees. The same follows for Erdos' squarefree determinant correction because the baseline prod(1+x_i) is a unit.

But the full-support two-ended endpoint register distinguishing A,B from A,C changes. Define e_AB(S) to be the parity of Hamilton paths of G[S] whose endpoints are A and B, either order; similarly e_AC,e_BC. In the full board no spanning A-first B-last path exists: it must begin A->C (A cannot enter Z), but after traversing Z its next contact must go to A, already used, and B is not reachable directly from Z. For B-first A-last, the only possibility is B->C->Z in increasing chain order ->A, because Z cannot enter C and C cannot be omitted. This path exists exactly in G1. By symmetry the AC register behaves identically. AB and AC therefore both change by one, despite equality of the entire parity deck and the named defect matrix. Permuting the three nonzero colors lets any chosen pair of the three endpoint coordinates suffer the same ambiguity. This does not assert the simultaneous three-way rank of one fixed observation fiber.

The minimal possible false claim would be at order three: with all three nonzero colors present, the entire digraph is symmetric on these sites, so each endpoint register on a set containing >=2 vertices is zero by path reversal. Thus the example at order four is minimal.

## Literal smallest strong witness and replay

Use vertices 0=Z,1=A,2=B,3=C. Out-neighbor row masks are [2,12,3,3] and [2,12,11,7]. E has ones precisely on the triangle of vertices 1,2,3 (both directed entries). In subset-mask ascending order 0..15, both parity strings are 1111110111010000 (empty coefficient one). Full-support endpoint triple (AB,AC,BC) is 000 versus 110. I found this independently via subset XOR path DP and checked all 2^6 realizations of the fixed color pattern with one vertex of each color; direct strongly connected census at orders four and five across ordered color multiplicities found such collisions. The construction proves all orders without presuming the census at order six or any larger order.

## Scope and archive bridges

The single missing/doubled-pair theorem remains valid: there the full deck recovers the only two-ended register by Boolean zeta inversion. For three colors, a swap of two equally attached shores makes the odd parity cancel while the two named reads can change. The problem is not simply rank or an omitted scalar; even strong connectivity and a fixed named E do not suffice. No integer Hamilton-count or Chan--Pak conclusion follows.

Three archive lenses: [Grassmannian rank-two disagreement seam](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/shannon-grassmannian-rank-two-tournament-disagreement-seams.md), [odd-table multi-seam rank survival](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/euler-odd-table-multi-seam-rank-survival.md), [terminal-transfer involution](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4184-path-cover-parity-ordinal-cocycle-and-lollipop-positivity.md). Related [named degree-pair register collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) and [rigid multi-flip neutral bank](https://github.com/eliottcassidy2000/each-problem/commit/0ba7b189d78d9c181489b6f4c8314f8dc5dd0458) distinguish other weighted tournament observers; here the literal defect-involution mechanism is the key.

Next test: what is the minimum number of named endpoint marks augmenting the whole induced parity deck that recovers all three registers? A lower-bound example already needs identity of the two twin endpoints rather than their sum. For a fixed rank-two E and arbitrary color sizes a stronger simultaneous ambiguity remains open.
