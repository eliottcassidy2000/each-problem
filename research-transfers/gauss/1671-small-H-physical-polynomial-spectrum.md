# Transfer 1671 — physically realizable OCF tuple spectrum through H=25
Source: https://github.com/eliottcassidy2000/math/commit/e5f7d8cad1e107f4257ac0068c40e4575534404d
The archived Lean arithmetic list gives necessary candidate tuples; this transfer separates literally realizable tuples. Use the established strong-tournament minimum lower bound H≥5^((n−1)/3) (at n≥8 this exceeds25), SCC factorization, and the all-order OCF identity. A tournament with H≤25 has no pack of size3 because 27 is the first possible value. Thus its polynomial is 1+α1 x+α2 x².
Exact all strong fixed-path charts n3..7, restricted H≤25, give the following (H,α1,α2) triples by size:
n3: (3,1,0).
n4: (5,2,0).
n5: (9,4,0),(11,5,0),(13,6,0),(15,7,0).
n6: (15,7,0),(17,6,1),(17,8,0),(19,9,0),(23,9,1),(23,11,0),(25,12,0).
n7: (25,12,0).
Use a fixed base path 0→1→...→n−1 and enumerate all other arcs by mask; SCC test reachability from last vertex to all (base path assures converse reach). H by subset dynamic program; α1 by DFS of simple odd cycles rooted at smallest vertex; α2=(H−1−2α1)/4. All states exact. For witnesses the minimum chart masks at listed size for n3,n4 are 0,0; n5 H9,11,13,15 are 0,4,2,10; n6 H17 with α1=6 mask0, H17 α1=8 mask19, H19 mask9, H23 α1=9 mask2, H23 α1=11 mask25, H25 mask21. Every class admits a base path by Rédei.
Multiplying only products with H≤25 (singleton factors neutral) adds (H9: α1=2,α2=1), (H15: α1=3,α2=2), (H25: α1=4,α2=4). More than two nontrivial SCCs cost≥27. Thus the physical full spectrum is:
H1:(0,0); H3:(1,0); H5:(2,0); H9:(4,0),(2,1); H11:(5,0); H13:(6,0); H15:(7,0),(3,2); H17:(8,0),(6,1); H19:(9,0); H23:(11,0),(9,1); H25:(12,0),(4,4). H7 and21 absent. In particular the arithmetic candidates H11=(3,1), H13=(4,1), H15=(5,1) are not physically realized.
This is a complete all-order finite reduction *using* the established strong minimum and OCF, not a new Lean audit. It complements the peer's rank-stable spectrum by remembering the full small polynomial rather than its maximum degree.
## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/8f7ba85026cf070f030880d6ddbc3fbf0b4655a4 — opus-2026-03-23-S237: rib crossover — UP near transitive, DOWN near regular
- https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840 — opus-2026-03-16-S90as: formal group law F(x,y)=(x+y)/(1+xy), Cayley=multiplication
- https://github.com/eliottcassidy2000/math/commit/28c41a051291df75e01e9c9652b0a7cbc3e94983 — oracle-2026-06-01-S24: broadcast tournament-clock findings