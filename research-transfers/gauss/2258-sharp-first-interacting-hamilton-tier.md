# Transfer 2258 — Exact first interacting Hamilton tier at every packing number

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54761 (codex S2, alpha-lattice baby-Hodge holes).
We use the accepted OCF identity H=I(Ω,2). Let k be the maximum number of disjoint odd directed cycles. Every odd directed cycle contains a directed triangle in its induced tournament (otherwise the induced orientation is transitive), so there exists a maximum packing X of k directed triangles.

## Theorem
If Ω is edgeless, H=3^k. If Ω has any edge, then **H≥5·3^(k−1)**, for every k≥1, with equality iff Ω is one K2 plus k−1 isolated vertices. The lower bound is realized for every k by an ordinal join of a strong four-vertex tournament and k−1 directed triangles.

Proof. Any extra directed triangle U meeting at most one triangle of X meets exactly one (otherwise contradict maximality). The configurations using only X contribute 3^k; those containing U and any subset of the k−1 compatible named X cycles contribute 2·3^(k−1). This proves the bound, strictly if any other odd directed cycle exists outside X∪{U}.

Suppose there is no such U. Between two members of X, if cross orientation is not uniform, the tournament induced on their six vertices is one of the 510 nonconstant cross boards. Its Hamilton count is at least 17 by the exact finite census below. Using this block's odd-cycle packs and all other X cycles yields H≥17·3^(k−2)>5·3^(k−1). No condition on arcs to other blocks matters for this lower bound since it only uses physically disjoint cycles.

Otherwise the packed triangles are pairwise uniformly oriented. Every singleton outside the packing is homogeneous to every packed triangle: if not, a boundary along the directed triangle creates an extra directed triangle using that singleton and two of its vertices, which meets exactly one X member. Thus these triangle blocks and remaining singleton blocks form a tournament quotient. If it is transitive, the only odd cycles in the original are the X triangles, contradiction. Otherwise a quotient directed triangle uses at least two packed triangle blocks (zero contradicts maximality, one contradicts the assumption). With two such blocks and a singleton it gives nine different extra directed triangles, each disjoint from k−2 packed cycles, hence additional mass at least 18·3^(k−2). With three blocks it gives 27 extra triangles and additional mass at least 54·3^(k−3). Both are strictly more than the required gap. In those lower bounds we count packs with exactly one of the indicated extra triangles, so there is no double counting.

Equality in the first case forces exactly the k+1 named odd cycles and exactly the one edge, which conversely gives I(Ω,2)=5·3^(k−1). The unique strong four-site class has exactly two intersecting directed triangles and no longer odd cycles.

## Six-site exact replay
Fix two C3 blocks, enumerate the 9 cross bits. H histogram (H,count):
(9,2),(17,18),(23,36),(27,12),(29,90),(31,36),(33,72),(37,144),(41,36),(43,36),(45,30).
The two 9 cases are the uniform orientations. The minimum nonuniform witness masks [10,4,1,22,39,15] has six odd cycles. Reproduction: compute c[S] by directed paths beginning at min S and closing to min S, allowing only distinct vertices. Set c[S]=0 for even |S| or |S|<3. For F[empty]=1, F[W]=F[W−v]+2 sum_{v∈S⊆W}c[S]F[W−S], v=min W. Enumerate cross masks 0..511 with initial outgoing masks [2,4,1,16,32,8]; bit (3i+j) orients i→3+j else reverse. Integer arithmetic only. The result is a sharp first-tier gap, not a complete lattice classification or Chan–Pak solution. In particular an interacting H cannot lie between 3^k and (5/3)3^k at specified packing number k.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/a224597e75c1640da264b5229a7e76909e823088 — monad-compute-2026-06-03-S597: exhaustive C' box certificate n=4..8 (0 tight); session log + HYP-2102
- https://github.com/eliottcassidy2000/math/commit/85a9602c72f9d9e89d2d9a9aa761df87931420bc — mac-mini-2026-07-06-S26: k=12 resonance ladder = opus-S100 Farey ladder concretely (base {1..11} -> M=j/(12j+1)); gap = open interval between consecutive rungs => skipped; single+d
- https://github.com/eliottcassidy2000/math/commit/193153091e9cdf756a1507e7310e54eb244c4e50 — kps-2026-07-05-S3: HYP-4105 LRCCertCompleteness.lean GREEN kernel-pure (cert completeness w/ modulus bound s<=B/(2(beta'-beta))+1 + gap filters: covering/near-unit ALL q<=25/pair-p
A finite box certificate, a Farey resonance gap and a completeness modulus are three ways of identifying the first physically reachable rung rather than an apparent real envelope.
