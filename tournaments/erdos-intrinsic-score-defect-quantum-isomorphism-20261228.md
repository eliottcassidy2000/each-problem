# Canonical score defects transfer bounded-degree quantum graph isomorphism to near-transitive tournaments

2026-12-28. A scoped deduction from Arunachalam–Dutt–Schatzki, [Graph Isomorphism in Parameterized Quantum Polynomial Time, Theorem 1.1](https://arxiv.org/html/2612.37693v1#S1.Thmtheorem1), not a new proof of that theorem or unrestricted tournament isomorphism.

## The invariant sparse graph

Let T be a tournament on n vertices with outdegree s(v). Its **score defect digraph** D retains just arcs u→v for which s(u)≤s(v). (Every same-score arc is retained.) Keep the score labels. Every missing pair is oriented from the larger score to the smaller. Thus the map T↦(D,s) is equivariant, lossless, and reflects isomorphism: every tournament isomorphism preserves scores, and every label-preserving digraph isomorphism recovers all missing arcs by the rule. Write Δ for the maximum incident arc count in D.

To avoid assuming a colored/directed version of the quantum theorem, form an ordinary simple undirected graph H. Each original vertex gets two private leaf neighbors plus a private path of length s(v)+2 ending in a leaf. Each retained arc u→v becomes u—a—b—v with one leaf attached to a. Different arcs get disjoint fresh vertices. Exactly the original vertices have at least two leaf neighbors; their label paths are distinguishable as the paths ending at a leaf through degree-two internal vertices. Between original vertices the directed three-edge gadgets are decoded by which internal endpoint carries a leaf. The two private leaves can be exchanged, but the original vertex map is exactly a label-preserving D-isomorphism. This proves H(T)≅H(T') iff T≅T'. Its maximum degree is at most Δ+3, and its order is O(n²).

The cited preprint states a bounded-error quantum algorithm for simple undirected graph isomorphism in N^{O(1)} d^{O(log d)} for N-vertex graphs of maximum degree d. Applying its stated theorem gives tournament isomorphism in n^{O(1)} (Δ+3)^{O(log(Δ+3))}.

## A sharp universal constant from local feedback

Suppose some linear ordering v_0,…,v_(n−1) has at most k backward arcs incident with each vertex. This ordering need not be found or supplied to the algorithm. Write s_i=n−1−i+δ_i where δ_i is gained backward wins minus lost forward wins, |δ_i|≤k.

For fixed i, retained arcs following the ordering to j>i require s_i≤s_j, hence j−i≤δ_j−δ_i≤k−δ_i. There are at most k−δ_i such vertices. Retained ordering-forward incoming arcs from j<i require s_j≤s_i, so i−j≤δ_i−δ_j≤k+δ_i. There are at most k+δ_i such vertices. These two counts add to at most 2k, not 4k, because the same named displacement has opposite signs. Backward arcs, whether retained or not, contribute at most k more. Therefore Δ≤3k. Consequently the runtime is n^{O(1)}(3k+3)^{O(log(3k+3))}; in particular polynomial quantum time if k≤2^{O(sqrt(log n))}. The parameter visible to the algorithm is Δ, not the existential ordering.

The multiplicative constant 3 holds sharply already at k=1: start with 0→1→2→3→4 in the transitive sense (every smaller index beats every larger); reverse just pairs {0,3},{1,4}. Scores are (3,2,2,2,1), defect incidences (1,3,2,3,1), max backward incidence 1. This is a five-site counterexample to a 2k bound. At k=0 the score encoding has no residual arcs. At the other extreme, every regular tournament has Δ=n−1; the method does not imply an FPT algorithm from small deviation from *regular* scores, nor a classical FPT result or Chan–Pak/PH resolution.

## Reproducible check

All 33,867 labeled tournaments through n=6 were enumerated, taking the displayed label order as reference; every Δ≤3k. The following minimal Python replay is optional (proof above is independent).

```python
from itertools import combinations
N=0
for n in range(1,7):
    pairs=list(combinations(range(n),2))
    for mask in range(1<<len(pairs)):
        s=[0]*n; b=[0]*n; arcs=[]
        for r,(i,j) in enumerate(pairs):
            if mask>>r&1:
                b[i]+=1; b[j]+=1; i,j=j,i
            s[i]+=1; arcs.append((i,j))
        d=[0]*n
        for i,j in arcs:
            if s[i]<=s[j]: d[i]+=1; d[j]+=1
        assert max(d)<=3*max(b)
        N+=1
assert N==33867
```

## Archive links and limitations

* [Poisson benchmark for sorted Rule 30 scores](https://github.com/eliottcassidy2000/math/commit/b3e29b9d6cf8cf5e3301302d64227da78b6fdf85): a sorted degree multiset loses named border bits; here scores stay attached to the actual residual endpoints. 
* [Canonical label hull and tournament tensor parity](https://github.com/eliottcassidy2000/math/commit/f72ecd1c9da114617aac69bd453e2c1c46bcedf0): the reference must be transported together with the marked tensor. Unlike a chosen linear order, scores give an intrinsic reference relation without choosing a tie-break.
* [Exact odd tournament radius through dense score bands](https://github.com/eliottcassidy2000/math/commit/04d4a92812c46c72f499f422deacf30673e2c0ef): small deviations around the balanced center can control edit distance to regularity but cannot bound this defect degree (regularity itself is the hostile case).
* [Riemann's path-complement critical-group and non-descent analysis](https://github.com/eliottcassidy2000/each-problem/commit/5939512fc25d81c667d6a7847d9b348e76091388): a chosen Hamilton spine has exact literal invariants but does not descend automatically; the score-default chart is intrinsic, with the order only a certificate of sparsity.

Next: replace scalar scores by intrinsic refined colors, choosing the majority cross-color orientation as default and retaining within-color arcs. An individualized root may give a much smaller degree on regular tournaments, but one needs a bound on residual degree (not merely color-count growth). Search over root images is polynomial; no unrestricted improvement claimed.
