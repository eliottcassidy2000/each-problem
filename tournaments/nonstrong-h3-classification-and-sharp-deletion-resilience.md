# S46: classify all nonstrong H3-positive tournaments and sharp deletion resilience

Historical source: [Kind-pasteur S46](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-104-from-kind-pasteur-2026-03-09-kind-pasteur-s46-beta3--1.md). Its proposed good-vertex induction fails even on [two ordered regular five-tournaments](https://github.com/eliottcassidy2000/each-problem/commit/05e6dc82fb1581015c21eb52f5ca0b23fdcc93a6). The [canonical live-edge quotient](https://github.com/eliottcassidy2000/each-problem/commit/b1569c34ec5b5923a07599300f2f855cb674a9aa), [H1 survival polynomial](https://github.com/eliottcassidy2000/each-problem/commit/808b5e5e9b34ed6b082179bbada7e8a4f03c0c81), and [ordinal join](https://github.com/eliottcassidy2000/each-problem/commit/8ffc80f42f916784e53914a5d869087e1124beab) give an exact classification rather than another sample.

**Theorem.** A nonstrong tournament has integral H3≠0 iff it has exactly two strongly connected components A→B, each with integral H1=Z. Then H3=Z, in either path convention and over every field. For arbitrary vertex deletions, its primitive parent H3 survives iff the parent H1 survives in each of A and B. The survival polynomial is R_A(z)R_B(z), with R the named H1 polynomial of the live-edge quotient. In particular among nonstrong tournaments with a nonzero H3 class surviving every deletion of at most r vertices, the minimum order is **4r+6**, and the unique equality type is the ordinal join of two copies of the cyclic interval tournament on 2r+3 vertices.

## Proof of the classification and inclusion rule

Every tournament is the ordinal join of its SCCs. The reduced augmented complexes tensor with one degree shift per join. Each nonempty tournament has reduced H0=0; integral H1 is free of rank at most one by the live-edge classification. In the shifted reduced grading its first possible exponent is 2. Thus for a join of at least two SCCs, shifted exponent 4 (ordinary H3) is possible only with exactly two components, selecting their H1. The integral Künneth theorem gives exactly the tensor Z⊗Z if both positive, and no Tor in this lowest possible degree. The same argument works over each field. This proves the classification even if one or both components have unknown higher homology.

For a deletion support meeting both A and B, the unique ordered run split is natural under inclusion, so the H3 map is the tensor of the H1 maps from the two induced subboards. The same low-degree Künneth argument applies even if those subboards become nonstrong. The H1 maps either vanish or are primitive isomorphisms by the live-edge theorem. If an entire side is removed, the child lies inside a single component. An old vertex of the other side provides a uniform cone apex, and the inclusion has zero reduced homology map. This establishes the stated product formula.

## Sharp order bound for r-deletion resilience

For an H1-positive factor T with canonical strong locally transitive quotient Q and positive module weights w_i, the minimum killing deletion budget is b=min_i Σ_{j∈N^-(i)}w_j, also equal to min_i Σ_{j∈N^+(i)}w_j by the symmetric survival formula. Its parent class survives through r deletions iff b≥r+1. For each quotient vertex i, both weighted shores must have ≥r+1 vertices; adding its nonempty module yields |T|≥2r+2+w_i≥2r+3. If equality holds, every w_i=1 and both shores have exactly r+1 vertices. The quotient is regular and locally transitive; its round order is therefore the cyclic interval tournament of order 2r+3. Conversely this tournament has b=r+1, attaining equality. Both factors must satisfy this bound independently, proving 4r+6 and uniqueness.

Examples r=0: two directed triangles on six vertices. r=1: two regular pentagons on ten vertices, uniquely minimum in the nonstrong class. r=2: two cyclic intervals of size seven on 14 vertices. The first killing budget is min(b_A,b_B); if they tie, the first-killer counts from the two sides add because distinct supports kill different factors. The entire survival polynomial is explicitly known for equality cases:
[
 R(z)=\left[(1+z)^{2r+3}-z^{2r+3}-(2r+3)z^{r+1}(1+z)^{r+1}\right]^2.
]
It tracks the parent class, not merely the Betti number on a card.

This does not prove β3≤1 for strongly connected tournaments or the universal good-vertex premise. The former open claim, in either path convention, now reduces exactly to strong founders; the latter is refuted by the r≥1 family even with all deletion maps primitive.
