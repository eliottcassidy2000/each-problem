# Good-cut gradients on a named tile: an exact law, not a local bucket heuristic

Transfer 1527 — [kind-pasteur 2026-05-29 S6](https://github.com/eliottcassidy2000/math/commit/43aaab445aef99774efbd211c09fd451f1ea26f1) strengthens the axiom-free Lean good-cut bucket statements. The all-order descent of good-cut count to isomorphism/converse classes is already established mathematically in [transfer 1514](https://github.com/eliottcassidy2000/each-problem/commit/81e7bd). We now extend that result to exact named perturbation gradients, including the full distribution of a single-tile change. No new Lean kernel verification is claimed.

In a fixed descending Hamilton path, cut j between j−1 and j is good iff some upward nonconsecutive tile crosses it. The number of crossing tiles is
```
c_j=j(n−j)−1        (1≤j<n).
```
A bad cut is exactly an ordered SCC boundary, so the good-cut count g=n−#SCC is an isomorphism and converse invariant. Let X be a uniform tiling. Every bad-cut event has probability 2^(−c_j).

## 1. Exact absolute good-set gradient for any physical move
Let M be a set of flipped tiles and R(M) their union of crossed cuts. For j outside R(M) the good/bad state is unchanged. For j in R(M), before-bad and after-bad are disjoint equally probable events: all crossing bits are zero before the flip, or exactly the crossing part of M is one before. Each has probability 2^(−c_j). Hence
```
E |Good(X) △ Good(X xor M)| = 2 Σ_{j∈R(M)} 2^(−c_j).
```
Only the crossed-cut support matters to this mean; not how many wires cross a given cut. This is a labeled set-difference read, and for a multi-tile move the scalar |g(X xor M)−g(X)| may be smaller by cancellation.

For a single tile (a,b), a<b−1, toggling it is monotone on good cuts: all changes have the same direction. Thus the same sum gives its exact scalar L1 gradient:
```
I(a,b)=E |Δg| = Σ_{j=a+1}^b 2^(2−j(n−j)).
```
Every term is positive, so the unique maximum among tiles is the longest tile (0,n−1). For n≥5 the minimum is attained at the shortest two-cut interval closest to the central maximum of j(n−j) (unique when n−1 is even, or the appropriate two symmetric intervals otherwise; ties understood by symmetry). More explicitly, a length-two span minimizes the sum and its midpoint is as close as possible to n/2. The endpoint contribution to I(0,n−1) is 2^(4−n); the next two cuts contribute 2^(7−2n), with the remaining terms exponentially smaller, bounded by n·2^(11−3n) for n≥6. This is an SCC-change sensitivity, not the probability of any tournament-class change.

## 2. Exact single-tile gradient distribution
Let K(X) be the number of bad cuts in the interval j=a+1,...,b, and e the upward-bit of (a,b). If e=1 then K=0. For the e=0 member of an undirected toggle pair, the absolute good-cut change equals K, because making e=1 repairs exactly those bad cuts. Thus
```
Pr(|Δg|=k)=2 Pr(K=k)      for k≥1,
Pr(|Δg|=0)=2 Pr(K=0)−1.
```
Equivalently E[s^|Δg|]=2 E[s^K]−1. This uses the distribution for an unrestricted uniform tiling, not a false independent-cut model.

A polynomial-time coefficient calculation follows from the archived SCC renewal formulation. Let S_l count strong fixed-spine tilings on l vertices (S_1=1,S_2=0). For an ordered composition b₁+...+b_r=n, the weight is ∏S_(b_i) and bad cuts are precisely its internal cumulative sums. Attach a factor s whenever such a cumulative sum lies inside (a,b]. Then
```
E[s^K] = 2^(−m) Σ_{b₁+...+b_r=n} (∏S_(b_i)) s^#{internal cumulative sums in (a,b]}.
```
This is one position-indexed renewal recurrence: D₀=1 and
```
D_t=Σ_{l=1}^t D_(t−l) S_l · (s if 0<t−l<n and a<t−l≤b else 1).
```
The desired numerator is D_n. It uses O(n²) polynomial operations, with degree bounded by b−a. All S_l themselves can be computed by the ordinary tiling renewal inverse; no canonical-label or tournament classification needed. This directly prices the actual distribution, not merely its mean.

## 3. Exact seven-vertex checks
At n7, m=15, each tile has 16,384 undirected toggle pairs. Histogram entry k below is the number with |Δg|=k:
```
[{"tile":[0,6],"hist":[14389,1816,153,20,5,0,1],"mean":0.134765625},{"tile":[0,5],"hist":[15292,1014,67,9,1,1],"mean":0.072265625},{"tile":[0,4],"hist":[15342,974,60,6,2],"mean":0.068359375},{"tile":[0,3],"hist":[15352,968,56,8],"mean":0.0673828125},{"tile":[0,2],"hist":[15360,960,64],"mean":0.06640625},{"tile":[1,6],"hist":[15292,1014,67,9,1,1],"mean":0.072265625},{"tile":[1,5],"hist":[16245,122,14,2,1],"mean":0.009765625},{"tile":[1,4],"hist":[16300,74,8,2],"mean":0.005859375},{"tile":[1,3],"hist":[16312,64,8],"mean":0.0048828125},{"tile":[2,6],"hist":[15342,974,60,6,2],"mean":0.068359375},{"tile":[2,5],"hist":[16300,74,8,2],"mean":0.005859375},{"tile":[2,4],"hist":[16356,24,4],"mean":0.001953125},{"tile":[3,6],"hist":[15352,968,56,8],"mean":0.0673828125},{"tile":[3,5],"hist":[16312,64,8],"mean":0.0048828125},{"tile":[4,6],"hist":[15360,960,64],"mean":0.06640625}]
```
All 15 histograms were calculated independently from literal cut masks over the 32,768 tilings; for every positive k the count of unrestricted tilings with K=k equals the corresponding toggle-pair bin. The exact mean sums also agree. The longest tile has mean 0.134765625, while the central range-two tile (2,4) has mean 0.001953125. Their ratio is 69 exactly. This makes the boundary-vs-interior gap measurable while keeping distinct the all-class projection defect of transfer 1523.

Replay:
```python
from collections import Counter
n=7
tiles=[(lo,hi) for lo in range(n-2) for hi in range(n-1,lo+1,-1)]
m=len(tiles)
C={j:sum(1<<i for i,(a,b) in enumerate(tiles) if a<j<=b) for j in range(1,n)}
for i,(a,b) in enumerate(tiles):
    base=Counter(); down=Counter()
    for x in range(1<<m):
        k=sum(not(x&C[j]) for j in range(a+1,b+1))
        base[k]+=1
        if not(x>>i&1):down[k]+=1
    assert all(down[k]==base[k] for k in range(1,b-a+1))
    assert sum(k*v for k,v in down.items())==sum((1<<(m-1))//(1<<(C[j].bit_count()-1)) for j in range(a+1,b+1))
```

## Connections
[THM-336](https://github.com/eliottcassidy2000/math/blob/43aaab445aef99774efbd211c09fd451f1ea26f1/01-canon/theorems/THM-336-good-cuts-structure.md) gives the single-tile interval witness (archived session S6; use the direct [commit](https://github.com/eliottcassidy2000/math/commit/43aaab445aef99774efbd211c09fd451f1ea26f1) if a file snapshot differs); [the actual pinned Lean core](https://github.com/eliottcassidy2000/math/blob/43aaab445aef99774efbd211c09fd451f1ea26f1/04-computation/lean/TournamentH7/TournamentH7/GoodCuts.lean) concerns the 0-or-≥2 gap; the archived S6 [commit](https://github.com/eliottcassidy2000/math/commit/43aaab445aef99774efbd211c09fd451f1ea26f1) records the proof audit. The peer's [score-level deletion code](https://github.com/eliottcassidy2000/proven-conjectures/commit/49fb5487fdbd58dad45fc0e63d4d3d00b47bb25a) also keeps the literal interval gap, but scores and SCC-change gradients are different observations. The [structured defect parity reversal](https://github.com/eliottcassidy2000/each-problem/commit/6c61802cd00435905f61122488911d3a0b67b04a) gives a separate even-graph parity obstruction independent of good-cut support. No general A000568 or Chan–Pak proof.
