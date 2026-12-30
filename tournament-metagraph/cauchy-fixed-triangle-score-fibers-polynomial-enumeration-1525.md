# Fixed cyclic-triangle counts: exact score fibers and the first asymptotic score collision

Transfer 1525: [kind-pasteur 2026-05-29 S4](https://github.com/eliottcassidy2000/math/commit/ece8e68f548e101c33f8d2fe4e7b0aa78756f8f8). The actual archived [SmallTournaments.lean](https://github.com/eliottcassidy2000/math/blob/ece8e68f548e101c33f8d2fe4e7b0aa78756f8f8/04-computation/lean/TournamentH7/TournamentH7/SmallTournaments.lean) contains the three transitive score lemmas and their bundled vector. We extend their uniqueness idea to all orders and fixed cyclic-triangle count. No new Lean kernel verification is claimed.

## 1. Sorted scores detect every ordered SCC boundary
Sort scores d₁≥...≥d_n. The prefix deficit
```
b_j = Σ_{i≤j}(n−i−d_i)
```
equals the number of backward arcs crossing that prefix (all prefix internal edges contribute binom(j,2)). Hence b_j=0 iff every arc across the cut points forward. Ordered strong components must appear in decreasing score order: every vertex of an earlier component dominates all later components, so its outdegree strictly exceeds every score in the immediately later component. Consequently zero prefix deficits are exactly the boundaries of the ordered SCCs. Subtracting the number of downstream vertices recovers each component's sorted internal scores.

Thus score fibers factor as an ordered product over actual SCC score fibers. In particular score-sequence equality is not just an aggregate statistic when discussing SCC composition: it identifies all the block lengths and their internal score profiles.

The cyclic-triangle count k=binom(n,3)−Σ_i binom(d_i,2) is visible from scores. A strong nonsingleton component of size s has at least s−2 cyclic triangles, so for fixed k it has s≤k+2; the number of such components is at most k. Their total size is ≤3k. All other vertices are singleton components.

## 2. Exact finite cores and eventual polynomials
Let a_{s,r} count strong unlabeled tournaments on s≥3 vertices having exactly r≥1 cyclic triangles, and b_{s,r} count their distinct sorted score vectors. For fixed k define
```
A_k(n) = number of unlabeled n-tournaments with k cyclic triangles,
S_k(n) = number of distinct sorted score sequences they realize.
```
For each ordered list of q nonsingleton SCC types, with sizes s_i and triangle counts r_i summing to k, put M=Σ_i s_i. At n≥M there are binom(n−M+q,q) placements of singleton gaps before, between and after these q components. Because SCC decomposition is unique these are distinct isomorphism types. The same argument applies to score patterns by Step 1. Hence
```
A_k(n) = Σ_(q,Σr_i=k,s_i) (∏ a_{s_i,r_i}) binom(n−Σs_i+q,q),
S_k(n) = Σ_(q,Σr_i=k,s_i) (∏ b_{s_i,r_i}) binom(n−Σs_i+q,q),
```
where terms are zero if n<Σs_i. Both are actual polynomials for all n≥3k, degree k when k>0, leading coefficient 1/k!. The unique top-degree core consists of k directed triangles. For k=0 both counts are identically one, the all-order extension of the tiny transitive score calculation.

The leading kernel sizes are:
- r=1: only C₃ (a_{3,1}=b_{3,1}=1).
- r=2: only the unique strong four-vertex tournament (a_{4,2}=b_{4,2}=1).
- r=3: only strong order five with minimal cyclic-triangle count, where there are exactly two unlabeled classes but one score vector (1,1,2,3,3). Indeed the minimum-triangle backward-chain characterization restricts to eight compositions of four; alternatively direct n=5 exact enumeration gives canonical masks 8 and 10, each with 120 labeled representatives. Both have that same score vector.

For fixed k≥3 the highest three binomial pieces are therefore
```
A_k(n) =
  binom(n−2k,k)
  +(k−1) binom(n−2k+1,k−1)
  +[2(k−2)+binom(k−2,2)] binom(n−2k+2,k−2)
  +O_k(n^(k−3)),
```
and S_k differs in the third term by replacing 2(k−2) with k−2. For k=1,2 use just the available leading terms; k=3 gives the exact polynomial since no smaller positive q remains.

The new collision law is
```
A_k(n)−S_k(n)
  =(k−2) binom(n−2k+2,k−2)+O_k(n^(k−3))
  ~ n^(k−2)/(k−3)!          (k≥3).
```
The relative excess over score patterns is ~k(k−1)(k−2)/n². The fraction of unlabeled classes lying in a nonsingleton score fiber is asymptotic to twice that, because the dominant collision consists of exactly the two possible five-cores with the same internal score. All configurations with lower q have O(n^(k−3)) classes. No assertion of this law when k grows with n.

In particular:
* At 0,1,2 cyclic triangles, sorted scores determine the tournament up to isomorphism at every order.
* At exactly three cyclic triangles, the only ambiguity is the strong five-core with singleton padding, and there are exactly n−4 double score fibers for n≥5. Other score fibers have cardinality one. The count difference is exactly n−4.
* For k=1,2,3 and n≥3k, the counts are respectively n−2, binom(n−4,2)+n−3, and binom(n−6,3)+2binom(n−5,2)+2(n−4). The score count for k=3 replaces the last term by n−4.

## 3. Reproducible small-core check
Integer enumeration of the 1024 labeled five-tournaments confirms precisely two minimum-triangle strong classes, each orbit size 120 and score (1,1,2,3,3). One can independently use the literal chain classifier in [transfer 1520](https://github.com/eliottcassidy2000/each-problem/commit/c359d279ef576c54a7c2a0e58b9438420e1bf93c). Here is the direct small replay:
```python
from itertools import combinations, permutations
from math import comb
n=5; edges=list(combinations(range(n),2));ps=list(permutations(range(n)))
def strong(a):
    for rev in (False,True):
        S={0}
        while True:
            T=S|{v for u in S for v in range(n) if (a[v][u] if rev else a[u][v])}
            if T==S:break
            S=T
        if len(S)<n:return False
    return True
classes={}
for mask in range(1<<len(edges)):
    a=[[0]*n for _ in range(n)]
    for k,(i,j) in enumerate(edges):
        if mask>>k&1:a[j][i]=1
        else:a[i][j]=1
    d=tuple(sorted(map(sum,a)))
    if comb(n,3)-sum(comb(v,2) for v in d)!=3 or not strong(a):continue
    assert d==(1,1,2,3,3)
    key=min(sum(a[p[j]][p[i]]<<k for k,(i,j) in enumerate(edges)) for p in ps)
    classes[key]=classes.get(key,0)+1
assert classes=={8:120,10:120}
```

## Crosswalk
The source's tiny transitive-score vector lemma is the first exact score fiber; the next strong-component score profiles are governed by the [S6 proof audit and score identity](https://github.com/eliottcassidy2000/math/commit/65380c3c035dffb70a7a6194d404203c40e62c58); the [minimum-cycle rigidity transfer](https://github.com/eliottcassidy2000/each-problem/commit/c359d279ef576c54a7c2a0e58b9438420e1bf93c) resolves all-order c3/c5 equality for n≥6. The peer's [unique exceptional root grammar](https://github.com/eliottcassidy2000/each-problem/commit/77cd5db52f4a26ffb230eb1c9b304d1a6cad0338) likewise uses actual ordered decomposition, but imposes chart membership; this count covers all tournaments in a fixed-triangle slice. No general formula for A000568, new Lean claim, or unrestricted Chan–Pak result.
