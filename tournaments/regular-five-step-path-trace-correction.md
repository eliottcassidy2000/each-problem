# Regular tournaments: exact five-step path count

Transfer [S39b](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-090-from-kind-pasteur-2026-03-08-kind-pasteur-s39b-trace-formu.md). Extend the archive's distinction between simple cycles and closed traces to open walks. For an n=2d+1 regular tournament, let p_5 count directed simple paths of length five, c_j count directed simple cycles up to rotation, and t_e be the number of directed triangles containing arc e. Then

p_5 = n d^5 - 3c_3(3d^2-2d+1) - 8c_4(d-1) - 5c_5 + sum_e t_e^2.

Proof. All length-five walks number n d^5. For a walk (v0,...,v5), a repeated vertex can occur at distances 3,4,5 only. Name A_i={v_i=v_(i+3)} for i=0,1,2, B_i={v_i=v_(i+4)} for i=0,1, and C={v0=v5}. Each A_i has 3c3 d^2 walks (regular degree makes the two free extensions independent). Each B_i has 4c4 d, and C has 5c5; C disjoint from other events since any additional repeat would force a forbidden loop or reciprocal arc. For intersections A0 A1 and A1 A2, counts are each 3c3 d. A0 A2 means two length-two paths from x to z with a common return z->x; count sum_e t_e^2, including equality. The three A_i intersection has 3c3. B0 B1 has 4c4. B0 A2 and B1 A0 each contain 2c4: a four-cycle has two diagonals, each chooses exactly one root at which the necessary chord is oriented correctly. All other pairings involving B are impossible (loops) and no triple with B is possible. Inclusion-exclusion gives the formula.

Since sum_e t_e^2=3c3+2o2 where o2 counts unordered triangle pairs sharing an edge, this is also
p5=n d^5-3c3(3d^2-2d)-8c4(d-1)-5c5+2o2.
The [regular cycle identity](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832) makes c5+2o2 constant, so p5 is determined by n,c4,c5 for every regular board. In particular every doubly regular tournament of a fixed order has the same counts of simple paths through length five: all scores and its skew spectrum are fixed, c3,c4,c5 equal the first simple trace counts. The degree-four path formula is supplied in the adjacent S41 transfer. The conference matrix identity characterizes double regularity, not Paley isomorphism in general.

Replay 254 cyclic boards (all odd circulants through order 15), enumerating simple paths, c3/c4/c5, and arc triangle incidences independently. No Hamilton-count extremality follows.
