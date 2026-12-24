# Minimum and next-weight Moore codewords as exact matching boards

**Conditional on a Moore-57 graph.** The star-cap idea in [S6130 Moore count archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_chanpak_counts_20261124), specifically degree57-ports.md, leads to a sharper exact low-weight classification of the binary adjacency null code and a matching-board inverse. It does not construct a Moore graph, a cap, or a Chan–Pak target.

## 1. Defect budget at weights 58 and 60

Let S be the support of a nonzero binary null word, m=|S|, t_v=|N(v)∩S| (even), and e=number of edges inside S. Count S pairs using the unique-common-neighbor law:
    C(m,2)−e=Σ_v C(t_v,2).
As Σ t_v=57m, this is exactly
    e+Σ_v t_v(t_v−2)/2 = m(m−58)/2.       (1)
Every term nonnegative. Also m is even since column sums of adjacency are odd. At m=58 the entire budget is zero: S is independent, all t_v are 0 or2. At m=60 let I be the number of isolated vertices in G[S]. Because the internal degrees are even,
    e=60−I+Σ_{v∈S,t_v≥4}(t_v−2)/2.
Substitute into (1):
    I=Σ_{v∈S,t_v≥4} (t_v−2)(t_v+1)/2
      +Σ_{v∉S,t_v≥4} t_v(t_v−2)/2.        (2)

Thus a weight-60 word without isolated vertices is EXACTLY a maximal cap as above: all inside degrees two and no outside multiplicity above two. More generally isolation numbers 1,2,3,6,7,11 are excluded by the first nonzero tariffs 5 (inside degree4), 4 (outside degree4), with the next tariffs 14,12. In fact for I<12 only 0,4,5,8,9,10 are possible; I=4 forces exactly one external degree-four witness and no other excess, I=5 exactly one internal degree-four site and no other excess. (These are necessary patterns, not existence.) Internal degree≥12 and external degree≥14 are impossible at weight60, because their individual tariffs exceed 60.

For any such word with m=58+2s, (1) gives the general exact degree-excess budget m s; it distinguishes old pair edges from high-multiplicity centers.

## 2. The minimum support gives a complete-graph matching model

At weight58 put Y={v:t_v=2}, Z={v∉S:t_v=0}. The sets partition the graph, with
    |S|=58, |Y|=1653=C(58,2), |Z|=1539.
Every unordered pair of S has one real center, so identify Y with the edges of K58. The equitable partition follows from Ax=2y and the Moore identity:
    [[0,57,0],[2,28,27],[0,29,28]].
No two Y labels sharing a vertex of K58 can be adjacent. For every y={a,b}, the 28 Y neighbors form a perfect matching of S\{a,b}: for each c other than a,b the unique c–y route must use another Y label containing c. The endpoint-degree and unique route property make those labels distinct in their incidence with c. For every z∈Z, its 29 Y neighbors form a perfect matching of all 58 S points. Each edge of K58 occurs in exactly 27 of the Z matching records. Distinct records intersect in at most one K58 edge, because two common Y neighbors would give a 4-cycle.

This is an exact dictionary: a minimum codeword yields a named bank of 1653 partial perfect matchings and 1539 full perfect matchings. A candidate bank must still satisfy reciprocity and all unique-witness equations, not just its matching counts.

Let M be the 58×1653 point/edge incidence, K the adjacency on Y, C the Y–Z incidence. Then
    MM^T=56I+J, MK=J−M, MC=J.
The first identity is the complete-graph count. The others are the literal matched endpoint equations. K has eigenvalue 28 on constants and −1 on the 57-dimensional centered point-incidence image. On ker M (dimension 1595) the exact identity is
    CC^T = 56I−K−K²,
and the eigenvalue interval is [−8,7]. Since C has only 1539 columns and the column sums are 29, the restriction C^T to ker M lands in the centered Z space of dimension 1538. Hence at least 57 eigenvectors of K in ker M must lie exactly at 7 or −8, with the remaining interior modes paired with the Z adjacency via the cross block, as in the archive residual Gram. These are extra exact filters on the matching bank.

## 3. Maximal cap is a cycle-square-deleted matching model

For the weight60, no-isolate case, S is a union of cycles of length≥5. Every pair of S either is adjacent on S, at distance two on S, or has a unique external center. The permitted two-label Y\S pairs are exactly the edges of K60 with the square of the disjoint cycle graph removed; each vertex has 55 allowed partners and there are 1650 allowed pairs. For every external center y={a,b}, since a,b have no common old neighbor, its Y\S contacts give a perfect matching on the 54 vertices outside {a,b}∪N_S(a)∪N_S(b). Those six removed labels are distinct by girth. There are 27 such matching edges. For each of the 1540 zero-contact vertices z, its 30 Y\S neighbors give a perfect matching of all 60 cap labels; each allowed pair is used 28 times across these records. Distinct records again overlap in at most one pair.

Compare the minimum weight58 geometry: complete K58, 29-edge full matchings and 27-fold replication; maximal weight60 geometry: cycle-square complement on 60, 30-edge full matchings and 28-fold replication. The opened two labels are not simply two new scalar channels; the deleted square determines the new matching constraints.

## 4. Research dictionary and checks

For weight60 the executable tariff check simply generates t even and accounts for every t=4,6,8,10,12 using equation (2). In particular inside tariffs 5,14,27,44,65, and outside 4,12,24,40,60. The cheap forbidden isolation numbers follow without an unknown graph. Equation (1) uses unordered physical pairs, not orientation counts. Neither the cap conjecture nor the minimum distance=58 attainment is proved.

Roots: [star cap and binary code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_chanpak_counts_20261124/degree57-ports.md), [rooted transport/pentagon word](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_switching_flags_20261124/TRANSPORT.md), [S6129 affine-plane alias](https://github.com/eliottcassidy2000/each-problem/commit/0deaa9f6ad20e99261766bc3445b8c262c7a241a). Compare Noether's finite-core receiver normal form and Weil's actual ring ramification: the isolation register prices each physical multi-contact; an equal scalar count alone loses how the pairs are partitioned. Possible Chan–Pak application remains a selector of nonuniform contacts using the named matching bank, not multiplication of a fixed profile.
