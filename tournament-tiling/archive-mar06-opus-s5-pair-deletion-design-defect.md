# March 6 opus S5: the two-vertex deletion defect of a triangle design

[Historical S5](https://github.com/eliottcassidy2000/math/commit/3c8057bd2a987c9ec902a4a4c3373a50cd25ba71) asks what doubly regular structure can supply beyond global counts. For a 2-(n,3,λ) cyclic-triangle design let B be its block count and r its replication. By [the previous extension law](archive-mar06-opus-s4-paley-pair-extension.md), the number of triangles disjoint from a triangle is d=B−3r+3λ−1. Thus P=Bd/2 disjoint triangle pairs exist in all.

Delete two named vertices u,v. Put K(u,v)=#{unordered {x,y} outside {u,v}: both uxy and vxy are cyclic}. Then the number of disjoint triangle pairs surviving deletion is

    P − (2r−λ)d + (r−λ)^2 − (n−2)λ^2 + (2λ−1)λ + K(u,v).

Proof: there are rd pairs meeting each of u,v. The intersection includes λd pairs where one triangle contains both marks. For the other intersection case, choose a u-only triangle and a v-only triangle, for (r−λ)^2 candidates. To require disjointness, exclude their common vertices w. The number of choices at w is (λ−I[uvw cyclic])². Its sum is (n−2)λ²−(2λ−1)λ. Candidates with two common vertices have been excluded twice, yielding +K. No third common vertex is possible. This proves the exact difference between two deletion cards: it is the difference of their K values, independent of the ambient parameters.

On prime Paley charts, pair transitivity makes K independent of the named pair. Independent counts at (n,K,survivors) give (7,1,0), (11,3,90), (19,10,10660), (23,15,44200). These K values coincide with binom(λ,2) in the four examples; no general formula from the design axioms alone is assumed. This targets a more local question than the earlier whole-design census and does not identify a Hamilton-path maximizer.

Cross-links: [marked cut reciprocity](archive-mar06-s25cc-marked-reflection-seam.md), [two-endpoint triangle changes](archive-mar06-s25h-two-endpoint-triangle-law.md), and [the pair-valued four-edge coefficient](archive-mar06-s25g-four-edge-closed-coefficient.md). For the last, if the four-edge trace coefficient on a two-delete card is known, the new formula deducts the pair term and recovers the surviving five-cycle count. Thus one shared-neighbor register can separate two contributions which an unmarked trace merges.
