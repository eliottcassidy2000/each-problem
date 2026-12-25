# Syntheme-design forcing and the sharp tripartite cyclic deficit

Chronological transfer 594, [Opus S87](https://github.com/eliottcassidy2000/math/commit/2a2310e4615f16340390a8826d8e48d959413e26). Its modular Jacobsthal assertion was refined in [593](https://github.com/eliottcassidy2000/each-problem/commit/50627ba8bfa3ead5250f14b3f9ced69cf9749555). Now retain the actual 6-site partitions. The ordinary Euler-characteristic convention must be explicit: for independence polynomial I(z)=1+Σ α_k z^k, χ=1−I(−1), so H+2I(−1)=3+Σ[2^k+2(−1)^k]α_k at H=I(2); equivalently H−2χ=1+Σ[2^k+2(−1)^k]α_k. Three disjoint odd directed cycles require at least nine vertices, not eight.

## Exact 6-site design, and physical realizability

Let the ten points be the unordered partitions of six labels into triples. Each of the fifteen perfect matchings M (synthemes) gives a block of four partitions splitting each matched pair. Two distinct partitions have intersection cell sizes 2,1,1,2 after choosing sides; a splitting matching pairs complementary cells, so exactly 2!1!=2 matchings realize the pair. Each point has six compatible matchings. This is the 2-(10,4,2) design. Triple completion is more restrictive: exactly sixty of the 120 triples of points occur in a block, each in a unique one; the other sixty cannot be simultaneously cyclic partitions of any tournament.

Here is a direct proof without homology or characteristic assumptions. Normalize two points to 012|345 and 013|245. The eight third points are represented by triples 014,015,023,045 or 024,025,034,035 (opposite triple implicit). Swaps 0↔1,4↔5 and the simultaneous swap (04)(15)(23) preserve the initial two points and act transitively on each listed bank. Thus there are only two representative tests.

For 014|235 the three triangles 345,245,235 must all be cyclic. Vertex 5 would have to point to exactly one of each pair of 2,3,4, impossible for three binary signs. This excludes the first orbit.

For 024|135 use the matching (05)(14)(23). The three specified partitions give six of the eight transversals; the two absent transversals 034 and 125 are opposite cube vertices. Assign a reference cyclic order to the three matched pairs A,B,C. Each of the twelve cross arcs has a sign relative to A→B→C→A. The eight transversal triangles are the vertices of the binary cube, and adjacency of two cube vertices means sharing a cross arc. A cyclic triangle has three equal arc signs. The six specified cube vertices induce a cycle and hence all use the same sign. Every cross arc is seen in at least one of those six, so the entire cross orientation is the uniform cyclic quotient. Consequently the two missing transversals are cyclic as well. This forces the fourth partition 034|125, and the matching is unique: the three binary cut coordinates pair each vertex with its unique complement.

In particular α₂=3 cannot occur on six vertices. If four cyclic partitions occur, the tournament is exactly C3[TT2,TT2,TT2], with arbitrary internal pair orientations. Conversely such a board has precisely the four splitting partitions, because a triple containing two points from one pair cannot be cyclic. Each matching gives 2 choices of cyclic quotient orientation and 2³ internal orientations, hence exactly 15·16=240 labelled extremal boards, each from a unique matching. Exact census of every labelled six-vertex tournament:
```
α₂ :         0      1     2    3    4
frequency: 17328  10880  4320   0   240
```
This is a physical realization of the design blocks, not a claim that any arbitrary 3-subset is a BIBD triple.

## Scalable cyclic blowup rigidity

More generally three named nonempty shores A,B,C of sizes a,b,c have arbitrary cross arcs. A transversal is cyclic iff its three signed arcs relative to the fixed cyclic reference agree. If the cross orientation is not uniformly cyclic, the number of noncyclic transversals is at least min(a,b,c). Sharp: reverse one cross arc joining the two largest shores in a uniform cyclic blowup.

Proof: if fewer than min(a,b,c) bad transversals exist, a whole slice at some vertex of A is good. All good signs in that slice agree by the connected rectangular grid, so every BC contact has the same sign. Any wrong AB contact creates c bad transversals, and any wrong AC contact creates b. Both contradict the deficit bound.

For equal shores a=b=c=t≥2, equality at positive deficit t holds **only** after one cross-arc reversal of a uniformly cyclic blowup. If a clean A slice exists, BC is uniform and every wrong AB or AC contact produces one entire length-t line of bad triples. Two different such lines have union greater than t (intersection size at most one), so one wrong contact is necessary and sufficient. If no A slice is clean, exactly one bad transversal lies in each slice. The rectangular graph of t² entries with one removed is connected (t≥2), so each slice has one common good sign; two slices have a common good BC cell, since t²−2≥2. Every AB/AC contact appears in a good transversal, hence these are all correct. Each wrong BC contact now produces one length-t line, and again there is exactly one. This is a sharp stability statement in the named tripartite cross bank, not an extremal theorem for arbitrary tournament scores.

For t=2 the exact cross-orientation census on the 12 binary cross arcs is:
```
bad triples: 0  1   2   3    4    5     6    7   8
count:       2  0  24  64  396  768  1432  960 450
```
The absent one-defect value and 24 two-defect witnesses agree with the structural theorem. Internal shore arcs are irrelevant to this census.

## Replay

For six vertices enumerate the 15 unoriented edge bits, then the ten triples containing vertex 0; test whether both that triangle and its complement are cyclic, using A_ij=A_jk=A_ki. Record the number and actual support. For the tripartite test enumerate all 2^12 sign words: the cross indices of a transversal (i,j,k) are 2i+j, 4+2j+k, 8+2k+i with i,j,k∈{0,1}. Count a bad triple when these three indexed bits do not agree. All 32,768 and 4,096 cases above checked exactly.

## Structural archive joins
- [Marked S6 syntheme in the prime-wheel extension](https://github.com/eliottcassidy2000/math/commit/636db8d6ae89231e1ed4b6eed75d27837efcbe87): the same fifteen matchings label actual design blocks here, not just a 6-to-2 numerical echo. The wheel's marked duad would select one physical pair within a block; this does not transport its prime gap law.
- [Transversal XOR Smith factors](https://github.com/eliottcassidy2000/math/commit/8a666241a69015e5ce8fd2da11bbd80605266be5): the named triple is genuinely a joint register, not its three separate marginals. Our cube signs give a physical rigidity counterpart rather than a new Smith theorem.
- [Projective cube cut coloring](https://github.com/eliottcassidy2000/math/commit/564ac56858f4288122df39f6f5b53bb804ddf6d2): distinguish cube coordinates and physical contacts; the six-cycle of surviving cube vertices really transmits a common sign.
- Peer [six-deck collision by marked cyclic triple modules](https://github.com/eliottcassidy2000/each-problem/commit/61a4803ef3c3f5077da7d6bdd2bdfa88039777f3): hidden modules may agree in a complete six-deck but disagree at larger pack order. The local block is completely rigid **once actual splitting partitions are named**, not from an anonymous deck. No unrestricted H spectrum, Gilbreath or Moore57 proof.
