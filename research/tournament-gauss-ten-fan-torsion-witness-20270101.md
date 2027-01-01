# Ten actual edge fans introduce torsion
2027-01-01. Improves Parmenides' 12-fan actual winding construction (Slack 1798800465.423789), using the marked cycle idea from b870001ec0b9acda8750f4d6490b57ccb7521e1e. This parent is NOT transitive; it does not contradict Riemann's transitive-parent eight-fan floor in 9036fe481172e2b8ada5add2ceafa2c0ccef051f. Nor is it a minimality assertion.

**Theorem.** There is an eleven-vertex H1-zero tournament with only TEN marked edges whose off-fan quotient is Z^10 plus Z/2. Exactly eleven actual TT boundaries are necessary and sufficient to restore the full integral cycle lattice.

## Explicit board
Vertices 0,...,6 are the seven-site ring in order. Their shores are A,A,B,C,A,B,C. Helpers 7,8,9 belong respectively to A,B,C. Between shores orient A->B->C->A; every helper dominates its own ring sites. Within the ring shores take the arcs 1->0, 0->4, 1->4, 5->2, 6->3. Add v=10 with out-neighbors {0,5,6,7,8,9} (others beat v).
Zero-based out-neighbor row masks:
  [308,1333,1608,1171,1316,588,155,311,620,219,993].
Mark exactly the following ten edges and remove every TT relation using any of them:
  03,05,13,14,15,24,26,7-10,8-10,9-10.
The named ring 0,1,2,3,4,5,6,0 is entirely retained in the TT link of v; its first step traverses the internal edge backwards.

## Proof of exact torsion
Let W=T-v. In the unmarked-edge complex on W all edges involving helpers are retained. Every ring vertex can be replaced by its own helper: adding that helper to a retained transitive face preserves transitivity and uses no marked edge, because a transitive face meets at most two shores and the helper dominates its own shore. Thus the clique/TT complex on unmarked W retracts (via these dominated vertex replacements) to the three helper vertices forming a directed 3-cycle with no transitive face. It has H1=Z. A primitive cochain f is 1 on C->A edges and 0 on all other forward arcs, extended antisymmetrically. The ring evaluation is 2.

Modulo 2 put potentials [0,0,0,0,1,1,1] on the ring vertices. All unmarked TT link edges xy among ring sites satisfy f(xy)+pot(x)-pot(y)=0 mod 2: precisely the seven odd-gain TT chords are marked above, and the other odd-gain chords are cyclic with v (not TT). Edges from v to helpers are marked, so no helper participates in its retained link. Thus the retained ring link is connected (contains the ring) and every link cycle evaluates to an even integer; the ring evaluates exactly 2. Attaching the v cone over this selected graph therefore quotients H1(W)=Z by exactly 2Z, without adding a free class because the link is connected. All ten marked edges are bare edges in the off-fan complex, contributing ten independent free classes. This proves Z^10 plus Z/2, over integers.

For the FULL parent W has H1=Z by its primitive cross-shore cochain and the established H1 classification. The full link of v is connected: its outgoing shore contains all helpers; each incoming ring vertex beats the helper of the next cyclic shore, supplying a cross-link TT. Moreover the helper 3-cycle is a cycle in that full link, with unit gain. Hence all H1 is killed and the parent has H1=0.

## Exactly eleven physical restorations
Introduce each of the seven marked ring chords by its TT with a helper of one of its shores. Both other edges were unmarked; adding its previously bare edge and a triangular relation eliminates one free generator without altering the winding quotient. Introduce each of the three marked v-helper edges with its TT using ring vertex 0: v beats both helper and 0, the other edges were unmarked, so this again eliminates one free generator. Now the only torsion is the original Z/2. Finally restore TT v,0,3: the old link path 0,1,2,3 followed by chord 3->0 has winding 1, since the path contributes zero to f and 3 lies in C, 0 in A. This kills the primitive card quotient. Mod-2 rank eleven proves that fewer than eleven triangles cannot restore the full integral lattice. The restoration argument is topological/integral, not merely ranks in several fields.

Direct independent finite-field rank check using signed edge-boundary rows (cycle lattice rank 45): for p=2,3,5,7 full parent coranks are all 0; off-fan coranks are 11,10,10,10. The explicit witness was found by inspecting 7-site ring words with winding2 and selecting v orientations to make odd-gain chords cyclic rather than marking them. The claim does NOT infer any lower bound from that finite search or resolve the first possible marked-fan count.

Archive lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). One reversed internal traversal (0,1) allows the source mark to change shores without losing winding two; the mixed root orientations replace two genuine marked-edge costs. This is a physical nonstar fan obstruction, not a general path-H2 theorem.
