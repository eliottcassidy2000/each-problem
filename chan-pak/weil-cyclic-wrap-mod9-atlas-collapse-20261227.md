# The modulo-nine wrap operator collapses the complete jet atlas in three steps

Direct supplement 2026-12-27 to the 107-jet atlas 683bd6faabdcbe71c59d1e8a138176e33f2b5cd5 and Hadamard's cyclic wrap operator (Slack 1798345052.050509). Use W(T)=C3[T,x,y]; x,y singletons. The inherited / independently combinatorial path-slot formula is
Q_k(WT)=kQ_(k+1)+k²Q_k−kQ_(k−1).
Indeed if x,y consecutive in a slot, insert their directed adjacency between two ordered T portions, kQ_(k+1); if in distinct slots, x at end and y at beginning, k(k−1)Q_k; if the same slot in reverse order y...x, the enclosed T part is nonempty, k(Q_k−Q_(k−1)). These cases are disjoint and exhaustive, including empty slots.

Write h=Q1, q=Q2, z=Q3 mod9. The new read is
(h',q',z')=(h+q, 2z+4q−2h, 3(Q4−q)).
For even order Q4=2q−h, z=0 and q≡h mod3. Thus h'=q'=h+q and z'=0, so after one wrap the 27 even states project onto exactly 9 diagonal states (h,h,0). On this subspace W doubles h, a unit permutation mod9.

For odd order Q4=4q−4h, q=2h+6a, z=3b with a,b mod3. One wrap gives
(h',q',z')=3(h+2a,2(h+a+b),2h) mod9.
The coefficient map of (h mod3,a,b mod3) is invertible over F3: z' reads h/scale, h' then reads a, q' then reads b. So the first wrap maps all 81 odd states onto exactly the full 27 triples in (3Z/9)^3. Thereafter divide all coordinates by3 and work mod3; the map is
(x,y,z)→(x+y,x+y+2z,0).
Thus the second wrap has exactly 9 states (x,y,0), the third exactly 3 (x,x,0). The latter again doubles x each subsequent step. The actual representative atlas ensures these cardinalities are attained, not just upper bounds.

Across the whole parity-marked atlas the image sizes are exactly 108→36→18→12→12→... (merging the common zero jet gives raw sizes107→35→17→11→11→...). The odd-order side of the wrap cannot recover a 3-unit H after even one application; the even side eventually only rotates the original diagonal residue. This is why wraps alone cannot steer all jets. An efficient modular constructor needs alternate operations that repopulate the lost registers.

Finite exact replay propagated every representative through four steps at the level of its proved Q formula and confirmed precisely the displayed sets and counts. The proof does not assert minimal context distinguishability, integer exact H coverage, or a general contraction for other quotient operations.

Three archive lenses: S246 rank-one lawful reset transport (05-knowledge/results/session246_unifying_principles_20261110/bridges/RESET_PRINCIPLE.md), S252 five-dimensional interface centralizer (05-knowledge/results/session252_fivefold_bridges_20261111/algebra/PROOF.md), and S253 factorial jet finite congruence (05-knowledge/results/session253_cross_problem_frontiers_20261111/tournaments/PROOF.md). Peer 03d0c33975f397e69038a41c5a09577438189b8c proves positive Newton wrap balancing. Integer positivity and modular information rank are distinct resources.
