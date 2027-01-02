# Transfer 1083 — S110d: sharp quartic Walsh energy on regular observation graphs

Source: [S110d, actual commit message](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e). The only changed file in that commit is session state; the mathematical source is the message, which identifies 360 four-edge paths and 90 disjoint wedge pairs at order six. This continues [1082](https://github.com/eliottcassidy2000/each-problem/commit/50b89522e15b20d807e06ad5fe14a51529abc7c4).

## The observer
Orient the complete graph uniformly independently. Reveal the edges of any simple undirected d-regular observation graph G on n vertices. Normalize H, the number of directed Hamilton paths, by its mean n!/2^(n-1). In the conditional expectation onto revealed signs, a Walsh character on a four-edge set has nonzero coefficient exactly if it is a simple four-edge path (magnitude 2/(n)_4) or two vertex-disjoint two-edge paths (magnitude 4/(n)_4). Indeed contract the path components; each independent reversal cancels the signed contribution if its length is odd and doubles it if even. No other edge set is contained in a Hamilton path. Thus quartic energy is 4/(n)_4^2 times Q(G)=P+4D, where P counts unoriented simple four-edge paths and D unordered disjoint wedge pairs. The level-two energy is fixed among d-regular G, namely 4W/(n)_2^2, W=n*binom(d,2).

Let T and C denote the unoriented triangle and four-cycle counts (not necessarily induced).
The exact regular-mask theorem is
```
P = nd(d-1)^3/2 - 3(2d-3)T - 4C
D = binom(W,2) - n binom(3 binom(d,2),2)
    +(nd/2)binom(2d-2,2) + 3(2d-3)T + 2C
Q = Q0 + 9(2d-3)T + 4C
```
where Q0 is the degree-only combination of the constant terms in P and 4D. Here d>=2, n>=5. For d<=1 both energies vanish.

### Proof of the counts
The number of directed nonbacktracking length-four walks is nd(d-1)^3. A nonsimple walk must have equality of positions 0=3, 1=4, or 0=4; the first two have 6T(d-1) members each, their intersection has 6T, and the last has 8C members and intersects neither. Divide by two for reversal.

For D, start with all pairs of distinct wedges. Each vertex is in 3 binom(d,2) wedges. Subtract pairs sharing a vertex, add back pairs sharing two vertices and subtract pairs sharing all three. For distinct u,v put c_uv=|N(u) intersect N(v)|. The number of wedges containing both is c_uv+2(d-1)1_{uv in E}. The pair sum of binom(c_uv,2) is 2C; sum over edges of c_uv is 3T. The three-vertex correction is 3T (distinct wedges with same support must live in a triangle). Expansion proves D.

## Sharp optimum and stability

Write R=W-3T, the number of wedges with nonadjacent leaves, and
```
S = sum_{uv in E} c_uv(d-1-c_uv)
  + sum_{uv not in E} c_uv(d-c_uv)
```
over unordered distinct pairs. Both are nonnegative. Since sum c_uv=W, 4C=sum c_uv(c_uv-1)=(d-1)W-3T-S. Therefore the exact loss from the clique-bank upper bound is
```
Qmax_bound-Q(G) = (6d-10) R + S,
Qmax_bound = Q0 + (7d-11)W.
```
For d>=2 the coefficient is strictly positive. Equality iff R=0, which means every neighborhood is complete; each connected component is K_(d+1) by regularity. Consequently for n divisible by d+1 the entire set of maximizers is exactly the disjoint union of K_(d+1). For other n this is a strict upper bound, not a claimed attainable optimum.

Moreover each vertex in a nonclique component has a nonadjacent pair of neighbors (if its neighborhood were complete, its closed neighborhood would already be a whole component by regularity). Hence the number of vertices outside clique components is at most R, and the loss is at least (6d-10) times that number. This is an exact fourth-degree structural stability, not a statement about the full likelihood or an adaptive observer.

For d=2, there is an exact optimum at every n>=5 even when n is not divisible by 3: each graph is a union of cycles, and its shape score is 9T+4C. Write n=3a+r. For r=0 use all triangles; for r=1 use a-1 triangles and one C4; for r=2 use a-1 triangles and one C5. These are the unique maximizing cycle partitions. Indeed replacing any three fewer triangle vertices releases at most one more square in the first residue class, or at most two more squares in the latter; rigorously, starting from the maximum number of triangles set the deficit to j>=0, so residual length is r+3+3j for r=1,2. The square contribution is at most 4 floor((r+3+3j)/4)<=r+3+3j. For r=1 this is less than 9j+4 for j>=1; for r=2 it is less than 9j for j>=1. The j=0 remainder is exactly C4 or C5. The divisible case was settled above.

## Replay
Enumerated all labeled simple graphs on 3–6 vertices, retained the 196 regular masks (including trivial degrees), counted P by reversal-paired vertex permutations, D by unordered disjoint wedges, T by triangle triples and C by common-neighbor pairs. Every exact formula and bound checked. Independent of the signs or tournament scores. For example at n=6,d=2 compare C6 with two C3: same six wedges, Q(C6)=18, Q(2C3)=36, so the quartic energy is doubled (P(C6)=6,D(C6)=3; P(2C3)=0,D(2C3)=9).

The analogy with the [remote Toeplitz block](https://github.com/eliottcassidy2000/each-problem/commit/7d50a159bdfc0d4c76d888c67da464a02975ed25) is literal at the level of probe cardinality versus arrangement: equal degree and edge budget do not fix the first nonlinear read. Three related archive lenses: [multi-run component law](https://github.com/eliottcassidy2000/each-problem/commit/ff39b55ba34f5985cff95f12d86dbc69292d96db), [degree-sensitive moments](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). No Chan–Pak coverage or global P5 independence follows.
