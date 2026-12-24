# S227 extension: a strong gadget has a unique physical module, even when its size is unknown

Source [S227 structural graft-image certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session227_chan_pak_constructions_20261108/graft_images/PROOF.md), §5. A rooted graft image has a proper module M containing the marked new root t, with exactly one external vertex a dominated by M; every other outside vertex dominates M. The source says uniqueness is not asserted. The following strengthens that criterion without using numerical state inversion.

**Theorem.** All such root-containing modules form a chain under inclusion, share the same old root a, and any two nested distinct members M⊊N satisfy N\M→M. Consequently at most one candidate can be strongly connected, regardless of its size or gadget type.

Proof. Suppose valid modules M,N overlap (they contain t), but neither contains the other. Put A=M\N, B=N\M, C=M∩N, D=outside M∪N. All three A,B,C are nonempty. For a vertex in A, the module N makes its arcs to B∪C uniform; similarly B sees A∪C uniformly. The arcs between A and B are forced uniform in one direction, and these uniformities imply either A→C→B with A→B, or the reverse. In the first case each B vertex loses to M, so B is its unique external loss vertex; every vertex of D therefore beats M. Since vertices in D have uniform arcs to each overlapping module (they share C), all also beat N. But every A vertex beats N too, leaving N without any external loss vertex, contradiction. The reverse exchanges M,N. Hence nesting is compulsory. If M⊊N, the unique old root a_N outside N loses to N and hence to M; uniqueness implies a_M=a_N. Every vertex of N\M must then beat M. Therefore N is not strong if M is nonempty proper within it. This proves the theorem, including singleton modules.

## Polynomial physical decoder and unique strong-gadget derivation

For each a among the outneighbors of t in T, delete a and find the set M of vertices reachable from t in T−a. Accept exactly if M is strongly connected, a is dominated by all M, and every remaining vertex dominates M. Necessity: in a valid *strong* gadget module, after deleting its unique external loss, no directed path leaves M, and all its vertices are reachable from t. Sufficiency: these tests are exactly the source physical certificate. There is at most one successful a,M by the theorem. Reachability and verification take O(n²) per candidate, hence O(n³) total. Mark a and repeat to peel maximal strong-gadget histories. The chain of available strong modules is unique until there is none; no assumption that an arbitrary nonstrong gadget history is uniquely decipherable.

In particular for a prescribed strong rooted gadget B of order k, grafting is injective on rooted source isomorphism classes: any output isomorphism must map the uniquely recognizable M and a to their counterparts, so restricts to a source rooted isomorphism. Conversely that isomorphism extends. This is graph-level injectivity even if K_B is singular or profiles collide. Two different strong rooted gadgets cannot produce the same rooted graph, unless rooted-isomorphic and their induced source graphs are likewise rooted-isomorphic. This is stronger than the rational invertible-state theorem in a different direction.

## Exact labeled image census

Fix outer order n=m+k, t fixed and gadget B strong with rooted automorphism order g. Choose the k−1 other gadget labels, choose its rooted orientation on that set in (k−1)!/g ways, choose the old root a in m ways and orient all source arcs freely. The unique M,a theorem ensures these constructions are pairwise distinct. Hence the count is exactly
```
C(n−1,k−1) (k−1)!/g · m · 2^C(m,2).
```
For the archived B4 with rooted g=1 this gives exactly 24 images at n=5 and 240 at n=6, explaining the earlier enumeration. This counts all rooted images, not only strong outputs. Replacing the final source factor by the number of labeled rooted sources whose root reaches all vertices (and m≥2) gives the strong-output count by S226. Nothing about inverse profile feasibility or scalar coverage is inferred.

## Finite independent controls

All 5,404 rooted labeled tournaments of orders2..5: enumerate every rooted proper subset, test the original module/loss conditions, and independently run the outneighbor deletion/reachability strong decoder. 3,212 roots have nonempty valid candidate sets, maximum chain length4. Every candidate set is nested with the same loss vertex, and all 2,134 strong-module cases are recognized uniquely by the deletion algorithm. Singleton order1 has no proper module and is trivial. The proof above is fully all-order.

Three historical connections: S195 induced strong growth depends on actual reachability; S224 SCC birth grammar retains an ordered sequence even when H collides; S226's four-report observer reconstructs profiles but not the actual graph. The new theorem gives a different kind of recoverability from physical modules, rather than additional scalar reads. KPS's S221 congruence-complete crossing-matching program is a fitting contrast: modular readout can be complete despite sparse real support, while this decoding is exact once the literal physical graph is in hand. Chan–Pak remains open.
