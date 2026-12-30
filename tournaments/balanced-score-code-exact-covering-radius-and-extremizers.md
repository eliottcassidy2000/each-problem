# S74: sharp all-order covering radius of balanced-score tournament codes, with every farthest board classified

The [S74 archive](https://github.com/eliottcassidy2000/math/commit/35293e3360ef5b20ac4aff5caefebacf3bea6481) asks for Hamming covering radii of tournament codes and samples Hamilton-maximizer fibers. The unrestricted maximizing code remains a different object. We solve the natural balanced-score code exactly for all orders, including its farthest boards. The odd-order upper bound is consistent with the earlier degree-repair bound in [Making a tournament k-arc-strong by reversing or deorienting arcs](https://www.sciencedirect.com/science/article/pii/S0166218X03004384); the following min-cost dual gives both parities and the sharp equality classification.

Let B_n be all labeled regular tournaments if n=2m+1, and all nearly regular tournaments (outdegrees m−1 or m) if n=2m. Hamming distance means arc reversals.

**Theorem.** The covering radius is
    R_(2m+1)=m(m+1)/2,      R_(2m)=m(m−1)/2.
For n>=3, a tournament is farthest from B_n iff its linearly ordered strongly connected components contain a contiguous interval of total size m or m+1. Equivalently it is an ordered sum of up to three possibly empty blocks, with its middle block of size m or m+1, all cross-block arcs forward. Internal tournaments of the three blocks are arbitrary. For n=1,2 all boards already belong to the code and radius zero.

This determines both radius and extremizers without any maximum-H classification.

## Integral min-cost flow for exact distance

Reversing an arc i→j transfers one unit of outdegree from i to j. For odd order route a unit-capacity nonnegative flow on the original directed arcs, all cost one, with divergence b_i=d_i−m. Integral feasible flows correspond precisely to reversal sets achieving regular scores. Feasibility follows from any regular target on the same labels (e.g. the carousel). The minimum flow cost equals exact distance.

For even order use b_i=d_i−(m−1), add a dummy sink with demand m, and a capacity-one zero-cost edge i→sink for each original vertex. The divergence in original arcs is b_i minus chosen sink flow; after reversal the degree is m−1 or m according as its sink edge is unused or used. This again gives exact distance.

For either network the min-cost dual is the maximum over **integer** potentials π (and normalize π_sink=0 when present) of
    Σ_i b_i π_i − Σ_(i→j) max(π_i−π_j−c_ij,0)
with costs c_ij=1 originally and zero for sink edges. To see integrality directly, start from an optimal integral flow (there are finitely many). Its residual network has no negative-cost cycle or cost could improve. Shortest-path distances from a new source with zero-cost edges to all vertices are integers; negate them to obtain π. For every unused arc its forward residual inequality gives π_i−π_j<=c_ij, and for every used arc its backward residual inequality gives π_i−π_j>=c_ij. This makes each dual penalty tight and proves the equality without a relaxation gap. Sink normalization changes no value since total demand is zero.

## Odd order: parity-cut bound and extremizers

Since Σ b_i π_i=1/2 Σ_(i→j)(π_i−π_j), each original arc with δ=π_i−π_j contributes
    δ/2−max(δ−1,0).
For prescribed unordered potentials with gap t=|δ|, the larger of the two possible directed contributions is t/2 if t<=1 and 1−t/2 if t>=1. Since t is integer, pairs of gap one contribute at most 1/2, equal potential and gap-two pairs contribute at most zero, and any gap>=3 contributes strictly negatively. The gap-one graph is bipartite by parity of π, with at most m(m+1) edges. Thus every dual value <=m(m+1)/2.

Equality requires all potential gaps <=2, a complete bipartite gap-one graph with parity shores m and m+1, and every unequal-potential pair pointing from larger to smaller potential (otherwise its bound is strict). Hence the occupied potential levels are two or three consecutive integers. For three levels the middle level has cardinality m or m+1 and other levels combined have the complementary cardinality; for two levels each shore has one of those two sizes. This gives exactly the claimed ordered-block condition. Conversely given such an ordered sum, use potentials 2,1,0 on its three blocks. The gap-one pair count is m(m+1), all cross arcs have maximizing orientation, and equal/gap-two contributions vanish. So the lower dual certificate attains the bound. Transitive tournaments are particular witnesses.

## Even order: the sink prices nonzero potential levels

Now b_i=(d_i−(n−1)/2)+1/2. After adding the zero-cost sink penalties, the dual is the same sum of original arc contributions minus (1/2)Σ_i |π_i|. Let o be the number of vertices with odd potential. The gap-one graph has <=o(n−o) pairs and Σ |π_i|>=o. Thus
    distance <= max_{integer o in [0,2m]} o(2m−o−1)/2 = m(m−1)/2.
Equality (n>=4) requires o=m or m−1, all even potentials zero and odd potentials equal to ±1, and all cross arcs oriented from larger potential down. The zero block has size m or m+1. Conversely choose potentials +1,0,−1 on a corresponding ordered sum, certifying the displayed bound. This also handles any empty end block. In either parity an ordered cut cannot split a strong component, so the block condition is exactly the contiguous SCC interval criterion.

## Exact finite census

Independent multi-source Hamming-cube BFS from all balanced-score masks, without computing Hamilton paths:
```
n=3: radius1; distance bins 0:2,1:6
n=4: radius1; 0:24,1:40
n=5: radius3; 0:24,1:240,2:520,3:240
n=6: radius3; 0:2640,1:12720,2:13488,3:3920
n=7: radius6; 0:2640,1:55440,2:339360,3:731360,4:664608,5:265104,6:38640
```
Replay:
```python
from itertools import combinations
from collections import Counter,deque
for n in range(3,8):
    E=list(combinations(range(n),2));N=1<<len(E);m=n//2
    D=bytearray([255])*N;Q=deque()
    for b in range(N):
        d=[0]*n
        for i,(u,v) in enumerate(E):d[u if b>>i&1 else v]+=1
        if all(x==m if n%2 else x in (m-1,m) for x in d):
            D[b]=0;Q.append(b)
    while Q:
        b=Q.popleft()
        for i in range(len(E)):
            x=b^(1<<i)
            if D[x]==255:D[x]=D[b]+1;Q.append(x)
    assert max(D)==m*(m+1 if n%2 else m-1)//2
    print(n,Counter(D))
```

The theorem supplies the actual codebook radius and every equality board, while the prior [noise regularization theorem](https://github.com/eliottcassidy2000/each-problem/commit/9d993e326b0b931b58f7bd1d8acc6eced4933ec5) identifies a nontrivial regime whose expected-H maximizers are in this codebook. Being balanced does not generally mean maximizing H. Thus this does not identify the covering radius of the unsmoothed Hamilton-maximizer code or resolve Chan–Pak.

## Farthest-board probability under uniform labels (all-order asymptotic)

Because the equality description is explicit, the rare farthest class has an exact leading probability. For odd n=2m+1 it is
    2 binom(2m+1,m) 2^(-m(m+1)) · (1+O(m² 2^(-m))).
For even n=2m it is
    [binom(2m,m)+4 binom(2m,m−1)] 2^(-m²) · (1+O(m² 2^(-m))).
In particular the quadratic information cost is n²/4+O(n), quite different from typical score variance.

Proof: a two-block forward cut of size i has probability 2^(-i(n−i)) for each of binom(n,i) first shores. At odd order the relevant i are m,m+1; at even order m−1,m,m+1, giving the leading expressions. Any two forward cuts must be nested: otherwise an edge between their two set differences would have to point both ways. Different nested ranks here differ by at most two; for a fixed first cut only O(m²) other cuts can be nested, each imposing at least m−1 additional independent arc directions. Hence pair intersections are O(m²2^(-m)) relative to the leading sum.

For a genuine three-block ordered partition, fix middle B of size t=m or m+1 and split its complement r=n−t into nonempty end blocks of sizes a,r−a. Its probability is 2^(-tr−a(r−a)). Sum over B and splits, using Σ_{a=1}^{r−1} binom(r,a)2^(-a(r−a))=O(r²2^(-r)): separate a=1,r−1 and bound the remaining a<=r/2 by a(r−a)>=ar/2 and the exponential binomial tail. Since r is m+O(1), the complete three-block contribution is also of the stated error order. Every farthest board is a two- or three-block witness by the dual equality theorem. Bonferroni on the two-block events and this union bound prove both formulas. This counts labeled boards, not H-maximizers.

## Prior-canon credit, exact near-extremal defect and strong farthest classification

The [prior exact metagraph-radius theorem](https://github.com/eliottcassidy2000/math/commit/01024af2d4f36c6002568d9c169e20cb31921069) already proves these two radius VALUES and that maximum distance among strongly connected tournaments equals R_n−1. The min-cost dual here is an independent route; the contribution is the full equality description and asymptotic farthest mass, and the following stronger near-extremal statement.

For an integer potential π let A_1 be the number of unordered vertex pairs whose potential gap is one, D_far=Σ_{i<j: |π_i−π_j|>=3}(|π_i−π_j|−2), and J(T,π) the number of original arcs pointing from strictly lower to strictly higher potential. Notice that for every nonzero gap, choosing the wrong orientation loses exactly **one** from the maximum per-pair dual term. Thus the exact dual losses are
    R_(2m+1) − d(T,B_n) = min_π [(m(m+1)−A_1+D_far)/2 + J(T,π)],
    R_(2m) − d(T,B_n) = min_π [(m(m−1)−A_1+D_far+Σ|π_i|)/2 + J(T,π)].
The bracket is always nonnegative by the earlier parity-cut arguments. This quantifies the near-extremal geometry in terms of potential-level imbalance, lost gap-one pairs, long jumps, and literally misoriented cross arcs; it is not a bound derived only from scores.

If T is strongly connected and R_n−1>0, its maximizing potential is nonconstant and must have J>=1: if every nonlevel arc were oriented downwards, its nontrivial level cuts would be directed and T would not be strong. Hence distance<=R_n−1. For equality, the exact loss formula forces J=1 and the bracket zero. The potential levels must therefore be exactly the earlier farthest-board geometry. In other words:

**Strong farthest classification.** For n>=5, the strongly connected boards at distance R_n−1 are precisely those obtained by reversing one cross-level arc of one of the all-order farthest two/three-block ordered sums, subject to the resulting board being strongly connected. Conversely any such reversal changes the optimal extremal dual by exactly one, hence attains R_n−1 in the strong class. The known witness obtained by reversing the top-bottom arc of a transitive board is one member of this complete family. At n=3,4 the strong maximum is the degenerate value zero as in the prior result.

More generally if distance>=R_n−r then an exact optimal potential has J<=r and bracket<=r. At odd n, letting o count odd-potential vertices,
    m(m+1)−A_1 = (o−m)(o−m−1) + [o(n−o)−A_1],
where both terms are nonnegative. Thus both parity imbalance and missing adjacent-level pairs, and separately long-gap penalty, are bounded by 2r. For even n the same decomposition is
    m(m−1)−A_1+Σ|π_i|
     = (o−m)(o−m+1)+[o(n−o)−A_1]+[Σ|π_i|−o].
Again all terms are nonnegative. This gives a sharp exact loss ledger suitable for further classification near the farthest code layers.
