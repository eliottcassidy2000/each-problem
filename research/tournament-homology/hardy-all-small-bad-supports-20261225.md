# All small bad supports occur at every order n≥7

Source transfer 359, opus S51n, [archive](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). The archived full-span counterexample is not merely a small-order numerical accident.

Work with the distinct-vertex path complex, integral H1. Call v bad when H1(T)=0 and H1(T-v) is nonzero.

**Theorem.** For every n≥7 and every named subset D⊂[n] of size 0,1,2 or 3, there is a strongly connected n-vertex tournament with H1=0 and bad set exactly D. In particular the bad-indicator vectors span Z^n, not just R^n. No claim that larger supports cannot occur.

Proof. In lexicographic upper-triangle arc encoding (bit 1 means lower index beats higher), the five-site board mask 10 has bad set {2,3}; mask 41 has bad set {1,2,4}. Both are strong and H1-zero. Direct triangle elimination verifies each. Replace any vertex by a nonempty transitive fiber, retaining all coarse arc directions. This preserves H1: the degree-one cycle quotient can be computed using boundaries of transitive triangles. Indeed every forbidden endpoint pair of 2-paths is canceled by differences of paths with that pair; the arc between their intermediate vertices expresses the difference as two transitive-triangle boundaries. Inside each transitive fiber, the triangle relations telescope every arc to the chosen representative; using any exterior representative, the two triangles with a fiber pair give the same transport for all external arcs. Thus projection and section induce mutually inverse H1 maps, also over Z. This gives the same conclusion as [Gauss's module invariance](https://github.com/eliottcassidy2000/each-problem/commit/a2c90b802e4ad9a29d61d106d96cd66f935a13e0).

A deletion inside a nonsingleton fiber leaves the coarse board intact; deletion of a singleton yields the corresponding coarse deletion. For |D|≤2 duplicate exactly the undesired members of {2,3} in mask 10. For |D|=3 take mask 41. Pad a good fiber to reach n, then relabel. All remain strong since the coarse board is strong. n≥7 accommodates even duplicating both bad vertices. This proves the theorem.

Replay: all 1024 labeled five-vertex boards searched via cyclic triangle connected components (shared arcs, killed by a uniform exterior vertex). Strong H1-zero boards: 120 each with two and three bad vertices; the masks above are first witnesses. For n=7..16 and each target weight 0..3, 40 explicit blowups checked, zero failures. The finite check validates the constructions; the proof is all-order.

The same full-span argument refutes any fixed linear rank-three compatibility space in the strong subclass. Low Hamming weight is a nonlinear constraint; the remaining conjecture (no ≥4 bad vertices in an H1-zero parent) is separate.
