# Transfer 1771 (Opus S532): exact disjoint-pair class menus and the hidden apex context

Source [S532](https://github.com/eliottcassidy2000/math/commit/ee2db660a0572426787cd9e4f82c640869a2784b) identifies disjoint pairs as a maximum matching in a tile graph and claims that the dependent apex does not affect the four-class menu at n=4. The matching observation is correct, but the context claim is false. Here is the exact finite classification, with a concrete arithmetic cross-channel warning.

## 1. Exact matching capacity of the skip graph
The tile graph's independent sets are matchings in the complement of the base path. For n≥3 its maximum size is floor(n/2): upper bound is vertex counting, and for n=2m with m≥2 use pairs (i,i+m), i=1,…,m; for n=2m+1 use (i,i+m+1), i=1,…,m. All pairs skip at least two positions. This is a combinatorial capacity, not a count of independent isomorphism degrees of freedom.

## 2. Complete two-disjoint-toggle menu at order four
Fix matching pairs (0,1) and (2,3), independently orient their internal arcs, and fix the four between-pair arcs as a binary 2×2 matrix B (row-to-column is 1). There are sixteen contexts.

* If B has odd weight (one or three entries 1), the four matching orientations give all four tournament isomorphism classes exactly once. There are eight such contexts.
* If B is all zero or all one, every orientation is transitive. Two contexts.
* If B is a permutation matrix or its complement (two 1s in distinct rows and columns), every orientation gives the strong score type (1,1,2,2). Two contexts (the two 2×2 permutation matrices).
* If B has exactly two adjacent 1s in one row or column, the four orientations give two types, transitive or strong, twice each. Four contexts.

Proof: fixed cross-arc contributions to scores are the row sums for vertices 0,1 and 2 minus column sums for vertices 2,3. The independent orientations add (a,1−a,b,1−b), a,b∈{0,1}. This yields the displayed cases; odd weight reduces by row/column symmetries and reversal to exactly one matrix with a single 1, for which the sorted score vectors are (0,1,2,3), (0,2,2,2), (1,1,1,3), (1,1,2,2). These four score types distinguish all four order-four tournaments by the elementary classification (transitive, source+cycle, sink+cycle, strong). The other matrices give the stated lists immediately. Thus the exact menu-size histogram over all sixteen contexts is size1:4, size2:4, size4:8 (size3 absent).

For the source's fixed base path 0→1→2→3, vary the disjoint skip tiles (0,2),(1,3); between-pair matrix in groups (0,2),(1,3) is
    [[1, a],[0,1]],
where a=1 means aligned apex 0→3 and a=0 means closing apex 3→0. The aligned case has weight3, so indeed gives all four classes. The anti-aligned case is the identity permutation matrix, so all four tilings are strong and isomorphic. **The supposedly dependent apex collapses the four-class menu to one.** This agrees with the [conditional apex mean law](https://github.com/eliottcassidy2000/each-problem/commit/3f96b303b3ca023b41bbbaa0c41bb23437f708d5): a fixed Hamiltonian cycle forces strong connectivity, without asserting pointwise H monotonicity.

## 3. Arithmetic matching does not imply probabilistic independence
In n=14 the initial segment CRT pairs (1,8),…,(6,13) form a six-pair matching of the thirteen moving labels. But disjoint labels still sample a common time. Cross-class actual pair covariance at threshold1/14 for the coprime speeds 1 and 2, lying in different mod-7 classes, equals
    [B2(1/14)−B2(3/14)]/2 = 5/98,
by the [exact Bernoulli pair law](https://github.com/eliottcassidy2000/each-problem/commit/b32698543802518f9d8d51a0095c78ed8ca099f4). Thus coprimality and separate CRT classes do not imply independence. Even pairwise independence of all danger bits does not suffice to prove positive mass by the [sharp moment threshold](https://github.com/eliottcassidy2000/each-problem/commit/4e680cb19f49bf46945d0888101dfe6384af6c34). A true joint-phase constraint is needed.

Three archive lenses: [S532 independent pairs](https://github.com/eliottcassidy2000/math/commit/ee2db660a0572426787cd9e4f82c640869a2784b), [NUD succession variance](https://github.com/eliottcassidy2000/math/blob/849ebd1dc35d97118796a04959fdac7afea4281c/01-canon/theorems/THM-589-metagraph-H-variance-closed-form-nud-succession.md), and [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). All sixteen contexts and sixty-four matching assignments were also checked by exact integer score enumeration. This gives a literal smallest context-coupling theorem, not an independence proof for the actual runner clock.
