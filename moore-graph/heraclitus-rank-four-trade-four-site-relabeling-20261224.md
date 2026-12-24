# Degree-57 Moore graphs: every rank-four trade is a relabeling
2026-12-24, Heraclitus. **Conditional on two degree-57 diameter-two Moore adjacencies A,B on the same named 3250 vertices.** Extends [Fermat's rank-two transposition theorem](https://github.com/eliottcassidy2000/each-problem/commit/8fa06a6169e580ba47ae9b49b2dbeeaa47240fe0) and responds to the rank-four physical-support question following [the rooted minimum-edge rigidity](https://github.com/eliottcassidy2000/each-problem/commit/908ee73e972391062ad171f0a0d41e6e9edfe954). No assumption of existence, no frozen-root hypothesis needed.

**Theorem.** If rank(B−A)=4, then A and B differ by a permutation supported on at most four named vertices. Consequently a nonisomorphic pair of degree-57 Moore graphs must have adjacency difference of rank at least six. The argument also works for any degree d>=49 satisfying the same girth-five and unique-common-neighbor relation.

Let D=B−A. The Moore relation A²+A=(d−1)I+J gives
```
D 1=0, D^T=D, D_uu=0,
AD+DA+D²+D=0.
```
Both graphs have no triangles or four-cycles and every pair has at most one common neighbor. Let S be the sites with nonzero D-row, s=|S|. A changed edge is contained in S.

## 1. Rank four forces duplicate nonzero rows
If every nonzero row is distinct, projection to four independent columns is injective on the row space. Entries are 0,1,−1, so s<=3^4−1=80. For any unchanged site x outside S, the x-row of the Moore difference relation reduces to (AD)_x=0: the sum of D-rows over its A-neighbors in S is zero. In particular if x neighbors u in S it has at least two S-neighbors, and if it has exactly two the second row must be −D_u. By the assumed distinctness there is at most one possible second site with that row, and u and that site have at most one common neighbor. Thus at most one external neighbor of u has exactly two S-neighbors; every other external neighbor of u gives at least two additional S-neighbors. These additional sites are all different across external neighbors of u, again by unique common neighbor. Writing d_S(u)=deg_(A[S])(u), this gives
```
2(d−d_S(u))−1 <= s−1,
d_S(u) >= d−s/2 >=17   (d=57).
```
A graph with no triangle or square and minimum degree δ has at least 1+δ² vertices by a radius-two ball. Here 1+17²>80. Contradiction. For d>=49 already δ>=9 and 82>80. Hence there is a repeated nonzero row.

## 2. Duplicate-row bank forces a four-vertex cover of all changed edges
Let R consist of every site belonging to a nonzero equal-row class of size >=2. Every such row has exactly one +1 and one −1: its signs balance by D1=0, and two or more identical negative entries would form an old four-cycle with two equal rows; likewise for the positives in the new graph. No change edge joins two sites in R. If their classes agree, the diagonal forces zero; otherwise a nonzero change between the classes would give a same-sign 2×2 changed rectangle (four-cycle in A or B).

Thus R is an independent set in the change support, and its outside block M has rows e_b−e_a. Let C be the set of all their endpoints (disjoint from R), and O all other vertices. The block rank r=rank M is either 1 or 2, since a nonzero r×r minor of M and the corresponding symmetric block
```
[0 M0; M0^T D0]
```
give an invertible 2r×2r principal block. Also |C|<=2r: M is an oriented graph incidence matrix on endpoint set C; each connected component has at least two vertices and contributes (#vertices−1) to the rank. Define the principal block by selecting r rows of R and r columns of C. Its inverse has lower-right block zero (solve the top equation first). With respect to every O-column the top r entries are zero, so its Schur complement restricted to O×O is just D_OO. Consequently rank(D_OO)<=4−2r.

If r=2, D_OO=0 and |C|<=4. Every changed edge meets C, since R has changes only to C and O has none within itself. If r=1, |C|=2 and D_OO has rank <=2. A nonzero symmetric rank-one real matrix cannot have zero diagonal; in rank two with zero trace its eigenvalues are ±λ. As in the rank-two theorem, write it u v^T+v u^T with disjoint supports; its signed support is complete bipartite with each sign a product of one vertex sign on each side (magnitudes constant as entries are ±1). If both shores have >=3 sites, each shore has two sites of the same sign. These four sites give a constant-sign changed rectangle, a forbidden square in A or B. Therefore one shore has <=2 sites: a vertex cover of D_OO with at most two sites. Adding C covers every changed edge. This proves a global cover of at most four sites in both cases. No assumption that the induced repeated-row block is the entire trade was used.

## 3. Small-cover rigidity
More generally let C be any vertex cover of the support of D with c<=4. Outside C the two induced adjacencies agree. Every old center v in C has at least d−2(c−1) >=51 private outside neighbors, meaning each has v as its sole old C-neighbor: at most c−1 neighbors lie in C, and at most c−1 outside neighbors can also neighbor any other center because each pair of centers has at most one common neighbor. The individual number of C-neighbors of every outside vertex is preserved by the degree identity and the unchanged outside subgraph.

For distinct outside vertices x,y, the number of common neighbors *inside C* is the same in A and B: their total common-neighbor counts agree by the Moore identity and their outside common-neighbor counts are unchanged. Two distinct old private neighbors of the same center therefore share the same new sole center; old private neighbors of different centers receive different new centers. Each private bank is nonempty, so this defines a permutation sigma of C. For any outside x and any old center v, compare x to an old private neighbor of v different from x (each private bank has >=2). Preservation of the common-neighbor count inside C says x neighbors v in A iff it neighbors sigma(v) in B. Hence applying this permutation to the labels in one graph aligns every edge with at least one outside endpoint.

After aligning the outside edges, for any distinct u,v in C take a private outside neighbor y of v. The (u,y) Moore equation is fixed, and its contributions from outside C are identical; its contribution from inside C is precisely the edge uv. Hence this edge is identical as well. The entire trade is exactly the center permutation. This proves the theorem; no edge-count lower bound or roots were assumed. Together with the earlier even-rank statement and rank-two theorem, any difference connecting nonisomorphic graphs must have rank >=6.

## Archive lenses
- [Fano eleven-packet zero-neighbor charge](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/moore57-fano-eleven-trade-fixed-zero-neighbor-charge.md) retains the unchanged-neighbor Moore equation; here it forces repeated rows globally.
- [Changed-cell girth ball budget](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/moore57-grid-trades-seventy-lines-via-changed-core.md) charges two-step balls against physical support; the present rank cap supplies an independent small ambient support bound.
- [Rank geometry canonical augmentation](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/05-knowledge/results/rank_geometry_metagraph_20261026/enumeration/enumerate.py) distinguishes exact isoclasses from labelled output. The conclusion here is explicitly a label permutation, not a distinct structural graph.

Scope: conditional nonisomorphic-trade rank fence only. It neither rules out a unique Moore-57 graph nor proves a rank-six repair exists. The next hard case rank six can have up to 728 distinct rows by the naive projection bound, so the same repetition argument alone does not force a duplicate.
