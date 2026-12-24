# Transfer 395 — S51: all-order transitive-triple criticality, but full Ω2 criticality and surgical flip fail

Source [Opus S51](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76) claimed bad-vertex TT always rank-critical, and the outer flip destroys exactly one TT creating none. Distinguishing the transitive-triangle basis from the actual Ω2 generator bank repairs the first assertion and refutes the stronger versions.

## All-order theorem
Let H1(T;Z)=0 and suppose exactly three bad vertices B={a,b,c}, meaning each single deletion has H1=Z. Then B is transitive and its triangle boundary is rank-critical in the matrix of transitive triangle boundaries. Indeed [transfer386](https://github.com/eliottcassidy2000/each-problem/commit/2653689fb4025522cb7ab12d45c3eca827a1c6f8) proves ≤3 and gives two cases.

If every double-bad-deletion card is strong, normalize the primitive positive child cocycles at one common outside vertex. The positive-parent deletion theorem makes the restrictions literally equal on pairwise overlaps. Glue on the edges (each edge avoids at least one bad vertex). Every transitive triangle except possibly B avoids one of the bad vertices, hence its sum is zero. If B were cyclic, or if its transitive boundary had sum zero, the glued nonzero character would descend to H1(T), contradiction. Thus B is transitive and the glued cochain vanishes on every other TT but not B, proving rank-criticality.

If some double-bad-deletion card is nonstrong, transfer386 forces the three nonempty SCC banks A→M→C, with one middle vertex w=M and outer apices u,v with v→w→u and v→u. All bank edges get cochain value zero; let f(u,x)=1 on A,0 on M,C, and f(v,x)=1 on A,M,0 on C. Set f(u,v)=0 and extend antisymmetrically. An elementary TT check gives zero except on B={v,w,u}, where the transitive sum is 1. Thus criticality holds here too.

## Exact full-bank criterion
A forbidden-shortcut generator in Ω2 is the difference of two directed triangles sharing a directed edge. Their four-vertex tetrahedral relation expresses that difference as a signed sum of the two transitive triangle boundaries on those four sites (there are exactly two cyclic and two transitive triples). Consequently removing the sole TT generator B while keeping all diamond generators drops the full ∂2 rank iff NO four-vertex subtournament containing B has exactly two directed triangles. If one does, its diamond and the other TT reconstruct B, erasing criticality. If none does, every diamond uses only surviving TTs; the critical cochain above still detects B. This is an exact structural dictionary, not a numerical approximation.

## Six-vertex counterexample to the surgical and full-bank assertions
Use lex forward-arc bitmask 344 at n=6, adjacency
 000011
 100101
 110000
 101000
 011100
 001110
Parent H1=0, exactly bad vertices {1,3,5}, in order 1→5→3 and 1→3. The 4-card {1,2,3,5} has two cycles {1,2,3}, {1,2,5} and two transitive triangles. Exact ranks of transitive boundary matrix before/after removing B: 10,9; ranks including all ten pair-sharing diamond generators before/after: 10,10. Thus B is critical only for the TT-only matrix.

Flip 1→3 to 3→1. Parent H1 becomes Z (as the archive expected), but cycle {1,2,3} is destroyed and {1,3,5} is created; there are eight cycles both before and after. Thus one TT is created AND one destroyed, so the claimed single surgical TT removal is false already at the archived n=6 scale. The actual ∂2 rank still drops by one, because the flip changes the diamond relations too.

Replay: generate all 20 triples of the displayed mask, classify cyclic vs transitive by three directed signs. Orient every TT boundary as ascending signed triangle; for each pair of cyclic triples sharing an edge, orient both cyclically and include their difference. Rational Gaussian rank gives the listed 10/9 and 10/10, and the integral H1 criterion verifies the old and flipped boards. The finite scan across all n5 and n6 confirmed the TT-only theorem; 1440/4320 n6 three-bad boards have an outside vertex whose orientation to the outer two bad vertices differs. Do not conflate that scan with a proof about H2.

Roots: [S50 three-bank proof](https://github.com/eliottcassidy2000/each-problem/commit/2653689fb4025522cb7ab12d45c3eca827a1c6f8), [star-normalized triangle graph](https://github.com/eliottcassidy2000/each-problem/commit/9f59104a0c8f39e96f1e5be18bce28c764b383a9), [arc flip Ω2 change ledger](https://github.com/eliottcassidy2000/each-problem/commit/970c2bbde45e9433807257875cf6d1591eed4c9b). The recently distinguished [deletion-visible vs essential H3 line](https://github.com/eliottcassidy2000/each-problem/commit/adc2a0323f805c14ecf3b761fc5059fede7eade2) is the same warning: a rank in a partial generator bank need not be the rank of the global object. H2=0 remains open in this archive.
