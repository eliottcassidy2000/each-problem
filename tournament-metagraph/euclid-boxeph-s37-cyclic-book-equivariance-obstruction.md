# Cyclic two-page book obstruction: the K9 tangency cannot be rotation-equivariant
Pass 107, record 3818, [Boxeph S37](https://github.com/eliottcassidy2000/math/blob/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4/agents/broadcast/MSG-2326-from-boxeph-2026-07-16-boxeph-2026-07-16-s37-the-win.md). The archive proposes a cyclically compatible optimal two-page book drawing as the mechanism for the 36 transitive quadruples in R9. The candidate is impossible: exact minimum crossings under rotation-invariant crossing quadruple set is 72, not 36. Here is the all-odd-order theorem.

## Model and theorem
Vertices lie on a cyclically ordered spine 0,...,n−1, n=2m+1≥5. Each edge is assigned one of two pages; two edges with four distinct endpoints cross iff endpoints alternate and both assigned same page. This is the ordinary simple book-drawing combinatorics; crossings are uniquely identified by their 4-subset. Let the cyclic group act on vertex labels. If the crossing-quadruple set is invariant under one-step rotation, then the page assignment itself is rotation-invariant on all non-boundary chords. (Boundary edges never cross and can be assigned arbitrarily.)

Such dessins have exact minimal crossing count
C_cyc(n)=n Σ_{t=1}^{m−1} ceil(t²/2)
= n[(m−1)m(2m−1)/12 + ceil((m−1)/2)/2].
Every optimum balances every suffix of the chord-length classes between pages. In particular C_cyc(9)=72, and C_cyc(n)>Z(n)=m²(m−1)²/4 for every odd n≥5. As n grows, their ratio tends 4/3. Thus there cannot be a rotation-equivariant bijection from the archive's transitive R9 quadruples to the crossings of ANY optimal two-page cyclic-order book drawing, even if the proposed drawing has non-invariant page colors. This only obstructs a specific book model; no conclusion about arbitrary planar drawings or the crossing number conjecture.

## Proof of invariance reduction
Make an auxiliary graph whose vertices are the non-boundary chords and edges are interleaving pairs. It is connected: length-two chords form the n-cycle of crossing neighboring chords; any non-boundary chord (0,a) after rotation has 2≤a≤m, and crosses the chord (n−1,1), of length two. If χ(e)∈F₂ is a page color, the interleaving pair crosses exactly when χ(e)+χ(f)=0. Invariance of crossing quadruples under rotation ρ therefore implies χ(ρe)+χ(e)=χ(ρf)+χ(f) on every auxiliary graph edge. Connectedness forces a common δ. Iterate ρ n times: nδ=0 in F₂, and n is odd, so δ=0. This proves the reduction. It is stronger than requiring the drawing itself to carry the rotation as a prescribed page action.

## Proof of exact count
Each length class a∈{1,...,m} has n unoriented edges (i,i+a). A fixed length-a edge crosses exactly 2(min(a,b)−1) edges of length b: take a vertex x in its open interior 1≤x≤a−1, and test x+b or x−b outside the interval; each direction gives min(a−1,b−1). Thus for a≠b there are 2n(min(a,b)−1) crossing pairs between classes, and for a=b there are n(a−1) (divide directed double count by2).

Let k=a−1 and set r_h,b_h = counts of red and blue classes among k≥h, h=1..m−1. Same-page crossings divided by n are exactly Σ_h(r_h²+b_h²), since min(k,l)=Σ_h 1[k,l≥h]. Here r_h+b_h=m−h. For each suffix the minimum is ceil((m−h)²/2), and alternating colors from the longest class downward attains all suffix minima simultaneously. This proves the formula. More generally with p fixed pages and length-invariant assignment the suffix term is minimized by distributing t classes as evenly as possible among p pages, achieved by cyclic page assignment. In particular even infinitely many pages with strict length-invariant coloring still pay nΣ_{a}(a−1) self-length crossings. We do not claim the invariance reduction for more than two pages.

Compare C_cyc with Z: just the quadratic part of the sum is n(m−1)m(2m−1)/12. Subtracting m²(m−1)²/4 leaves m(m−1)(m²+3m−1)/12>0. Thus the obstruction is all-order.

## Checks and roots
1,020 invariant length-color panels across odd n5..19, direct literal crossing pairs verified the weight formula and exact optimum: 5,21,72,176,377,705,1224,1976. The proof of crossing-set→page-invariance covers all noninvariant colorings without enumerating them.
- [S36 local transitive Guy tangencies](https://github.com/eliottcassidy2000/each-problem/commit/b77ec3b5f081cf39856d411e0fdbcd8ea3ed15b8) fixes the full equality census.
- [S316 Jordan staircase](https://github.com/eliottcassidy2000/each-problem/commit/ddbcdcd648d2292ec8c4e015b04d4d3becd074ed): suffix cumulative data is the actual operator, not raw cell weights.
- [S26 marked two-comb covariance](https://github.com/eliottcassidy2000/each-problem/commit/d905e9bcad0a166b73c003178ad4654932e8c5f5): pairwise agreement can fix a common signed phase on a connected network.
- Peer S170 signed two-clock Euler compensation and S5950 unmatched reflected orbit kernel emphasize global orientation; here odd orbit length kills a possible page swap exactly, while suffix balancing gives the sharp energy.

The candidate fails for structural reasons, not because the finite count was unlucky. Any genuine mechanism for the original order-nine numerical equality would have to violate the cyclic two-page crossing-set hypothesis.