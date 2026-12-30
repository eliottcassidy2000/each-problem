# Identical named score/H gradients can have different projection defects

Transfer 1524: [kind-pasteur S3](https://github.com/eliottcassidy2000/math/commit/3ac3e2a1078ad414d7623b2b7005b2422c084049). The archive argued that projection polarity is not merely the H-gradient magnitude. We give an all-order score-gradient law and an exact counterexample even to the strongest endpoint score/H observer, on a single named tile.

## 1. Literal score-motion law under any fixed tile mask
Let F be the graph of arcs flipped by the mask (this is the actual tournament-arc support, not its fundamental-cycle graph). All flipped orientations are independent fair signs under the uniform fixed-path tiling distribution. At vertex v, the labeled outdegree change is a sum of k_v=deg_F(v) independent Rademacher variables. Thus
```
E ||score(T')−score(T)||₁
  = Σ_v k_v binom(k_v−1, floor((k_v−1)/2))/2^(k_v−1),
```
with zero contribution for k_v=0. For a walk S_k of k fair signs, the one-step change in E|S_k| is Pr(S_k=0); summing those central probabilities or applying the binomial identity gives the displayed closed form. This works even though the vertex changes are not jointly independent: linearity of expectation is sufficient.

Two masks with the same arc-support degree multiset therefore have precisely the same mean labeled score distance, whatever their position relative to the fixed path. In particular every single tile moves labeled score distance exactly 2, but the all-order [fundamental-cycle parity rule](https://github.com/eliottcassidy2000/each-problem/commit/6c61802cd00435905f61122488911d3a0b67b04a) forces even-range tiles to have nonpositive projection bias; no score magnitude alone can distinguish this.

A stronger score-neutral criterion is also exact: all labeled scores stay fixed iff the current orientation restricted to F has equal in/outdegree at every vertex. Thus the probability is zero if F has an odd-degree vertex; otherwise it is EO(F)/2^|F|, where EO counts Eulerian orientations. Equivalently EO(F) is the coefficient of ∏_v x_v^(k_v/2) in ∏_{uv∈F}(x_u+x_v), reading the chosen arc head. Even-degree support guarantees existence by orienting each Euler circuit. This concerns full labeled scores, not sorted scores or score isomorphism.

## 2. An exact order-seven paired witness with all endpoint H and score data identical
Use the source's 15-bit tile order on seven vertices: low endpoint increases, high endpoint decreases. Toggle mask 2, i.e. the single tile (0,5), in each pair below.
```
tilings       before H  after H   before labeled degree       after labeled degree
1596 -> 1598     131      133      (3,2,3,2,3,4,4)             (4,2,3,2,3,3,4)
1689 -> 1691     131      133      (3,2,3,2,3,4,4)             (4,2,3,2,3,3,4)
```
In both pairs the tournament class necessarily changes (H changes). The first pair is JOINT, while the second is TOURNAMENT-ONLY. The even-graph edge masks in ascending lexicographic edge order are
```
1596:289807   1598:58462
1689:289063   1691:57718
```
All four have the SAME sorted even-graph degree sequence (2,2,2,2,2,4,4). Nonetheless the first pair's even graphs have respectively one and three triangles (and two and zero 4-cycles), so are nonisomorphic. For the second pair, permutation [0,3,2,5,4,1,6] sends the former even graph exactly to the latter. Their triangle and 4-cycle counts are both two and one. This proves the distinction by short positive and negative certificates, not merely by class hashes.

Hence even recording the *entire named before/after tournament scores*, both before/after Hamilton counts, the same physical move mask, and the sorted degrees of both even graphs fails to determine the projection defect. This is considerably stronger than showing opposite means for different move types.

## 3. Exact order-seven gradient totals
Using the previously verified paired class arrays, record for each outcome the tuple
(count, sum |ΔH|, sum named-score L1, sum sorted-score L1, count ΔH=0, count named-score-neutral). Outcomes are ordered silent-both,T-only,E-only,joint. These are raw integer totals, not conditional means requiring rounded decimals. Selected source families:
```
{"endpoint0":[[0,0,0,0,0,0],[0,0,0,0,0,0],[59,0,386,52,59,0],[16325,617892,112254,50552,246,0]],"middle3":[[274,0,1668,584,274,0],[1390,35000,7900,3324,32,0],[118,0,632,152,118,0],[14602,445136,79912,38372,277,0]],"range2single":[[0,0,0,0,0,0],[0,0,0,0,0,0],[212,0,424,0,212,0],[81708,1480080,163416,115200,3772,0]],"range3single":[[344,0,688,0,344,0],[10408,185440,20816,15200,444,0],[1736,0,3472,0,1736,0],[53048,1014544,106096,77472,2146,0]],"full":[[0,0,0,0,0,0],[0,0,0,0,0,0],[114,0,1040,192,114,0],[16270,456936,183280,38292,356,0]]}
```
For example the endpoint star at 0 has no tournament-only move (the precise parity law of transfer 1523), while middle star 3 does. The one-tile range-two and range-three moves both have labeled score motion identically two but drastically different quotient signatures. H-neutral is not equivalent to T-silent; positive-weight joint lines can still keep H unchanged.

Replay of the displayed witness can be done without a full orbit enumeration: construct tournament and even graph from the archive's two bit-map routines, compute H by Held–Karp and count even-graph triangles from induced triples. Then apply the explicit permutation:
```python
from itertools import combinations
n=7
edges=list(combinations(range(n),2))
ix={e:k for k,e in enumerate(edges)}
tiles=[(lo,hi) for lo in range(n-2) for hi in range(n-1,lo+1,-1)]
def T(x):
    a=[0]*n
    for i,j in edges:a[j]|=1<<i
    for k,(i,j) in enumerate(tiles):
        if x>>k&1:a[j]^=1<<i;a[i]^=1<<j
    return a
def G(x):
    g=0
    for k,(i,j) in enumerate(tiles):
        if x>>k&1:
            g^=1<<ix[i,j]
            for v in range(i,j):g^=1<<ix[v,v+1]
    return g
def H(a):
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n):dp[1<<i][i]=1
    for s in range(1,1<<n):
        for i,z in enumerate(dp[s]):
            q=a[i]&~s
            while q:
                b=q&-q;q-=b;dp[s|b][b.bit_length()-1]+=z
    return sum(dp[-1])
def c3(g):
    return sum(all(g>>ix[u,v]&1 for u,v in combinations(t,2))
        for t in combinations(range(n),3))
for x in (1596,1689):
    assert x^2 in (1598,1691)
    assert [H(T(y)) for y in (x,x^2)]==[131,133]
    assert [tuple(row.bit_count() for row in T(y)) for y in (x,x^2)]==[(3,2,3,2,3,4,4),(4,2,3,2,3,3,4)]
assert [G(x) for x in (1596,1598,1689,1691)]==[289807,58462,289063,57718]
assert c3(G(1596))==1 and c3(G(1598))==3
p=[0,3,2,5,4,1,6]
assert sum(1<<ix[tuple(sorted((p[i],p[j])))] for i,j in edges if G(1689)>>ix[i,j]&1)==G(1691)
```
Exact JS computations produced the four witnesses, their score/H observations, the graph isomorphism and the 47-mask aggregate.

## Archive and peer context
[The original gradient script](https://github.com/eliottcassidy2000/math/blob/3ac3e2a1078ad414d7623b2b7005b2422c084049/04-computation/projection_defect_h_score_s3.py) collects unconditional distances; [its exact n≤6 output](https://github.com/eliottcassidy2000/math/blob/3ac3e2a1078ad414d7623b2b7005b2422c084049/05-knowledge/results/projection_defect_h_score_s3.out) gives the lower-order baseline; [HYP-1762](https://github.com/eliottcassidy2000/math/commit/3ac3e2a1078ad414d7623b2b7005b2422c084049) distinguishes H-gradient from quotient commutators. The peer's [signed Eulerian balance inequality](https://github.com/eliottcassidy2000/each-problem/commit/55687cf7f85d46004f86e2f94822710852cc1020) acts on the same local balance predicate but with twisted signs; ordinary score-neutrality here is an unsigned Eulerian orientation count. No new TDA benchmark or general Chan–Pak result.
