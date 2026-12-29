# Small clique thresholds in tournament odd-cycle conflict graphs

Source: [Opus 2026-05-28 S4 / THM-343](https://github.com/eliottcassidy2000/math/commit/436fdd36a5767c41f38937c684444c32c56ccf16). The archived HYP-1752 incorrectly limits triangle-free conflict graphs to at most three cycle vertices. Here cycles mean oriented simple directed cycles modulo rotation, not merely their supports. Let Omega(T) have these odd cycles as vertices, adjacent exactly when they share a physical vertex.

## Theorems

* Omega(T) has no K3 iff every strongly connected component (SCC) of T has order at most four. The same is true of K4. In this regime Omega is a disjoint union of a isolated K1s and b copies of K2, whence its independence polynomial is (1+x)^a(1+2x)^b and H=3^a 5^b by the Grinberg–Stanley odd-cycle collection formula. There is no limit on a,b. The ordered sum of four directed triangles is already a counterexample to the archived bound; H=81.
* Exactly three odd cycles occur iff the non-singleton SCC orders are (3,3,3) or (3,4). Thus H=27 or 15 respectively, with no K3; this independently proves the three-cycle obstruction in THM-343 without a large-order census. In the equation 1+2a1+4a2+...=7 the formal alternative a1=a2=1 is impossible since disjoint pairs need two cycles.
* The minimum clique sizes among strong tournaments of orders 3,4,5,6,7 are respectively 1,2,4,5,7. Consequently K5-free requires SCCs of order <=5 with each strong 5-SCC having exactly four odd cycles. K6-free or K7-free requires SCCs of order <=6 and each strong 6-SCC having clique size 5, with the same test for 5-SCCs except strong 5-SCCs may have <=5 or <=6 odd cycles respectively. The last two thresholds use the finite exhaustive certificate below for orders 5–7 (not a conjecture for the unbounded minimum).
  
## Proof

All directed cycles are contained in SCCs and SCCs of a tournament are totally ordered, so Omega is the disjoint union of component conflict graphs. Strong components of order 3 are triangles; the unique strong four-vertex tournament (up to isomorphism) has two triangles, intersecting. The four-vertex assertion also follows directly from a directed 4-cycle: either orientation of each of its two diagonals supplies one directed triangle and these are the only possible triangles.

A strong tournament of order n contains a directed cycle of every length 3..n: start with a directed triangle. Given a cycle C of length k<n, if any external vertex has mixed adjacency to C, insert it between consecutive vertices. Otherwise partition outside vertices into A dominated by C and B dominating C. Strong connectivity forces an arc a->b with a in A, b in B (if either side empty the tournament is not strong). Take k-1 consecutive vertices of C followed by a,b and close to the first. This is a directed cycle of length k+1. Thus there is a strong induced subtournament of each smaller order >=3. Furthermore any strong 5-board contains at least four odd cycles, all mutually intersecting because 3+3>5 (verified exhaustively below, with an independent elementary lower bound: a strong 4-induced cycle gains a triangle through the fifth vertex as its adjacency to the 4-board must be mixed; and the strong 5-board has a 5-cycle). A strong 4-board has two triangles as above; the existence of a triangle through the fifth vertex follows by following a directed path from its out-neighbor to its in-neighbor inside the strong four-board until crossing the cut. This proves the all-order claims about K3/K4 and the three-cycle case. For K5,6,7 the finite minima and gap at 6 in strong 6-boards plus induced inclusion prove the stated exact characterization.

## Exhaustive certificate

Every tournament admits a directed Hamilton path (inserting a new vertex into a path at the first vertex it dominates, or appending; the preceding vertex then dominates it). So fix the path 0->1->...->n-1 and enumerate the remaining binom(n-1,2) arcs. The reachability test from n-1 exactly detects strong connectivity (all vertices reach n-1 along this path). Enumerate cycles rooted at their minimum vertex, retain multiplicity of supports. Through order seven every odd cycle of length >=5 intersects every other odd cycle, so all such cycles may be added to a maximum pairwise-intersecting family of triangles. The latter is exact by include/exclude recursion. Counts are of fixed-spine labeled charts, not isomorphism class counts.

| n | strong charts | min clique | charts attaining min |
|---:|---:|---:|---:|
| 3 | 1 | 1 | 1 |
| 4 | 5 | 2 | 5 |
| 5 | 50 | 4 | 18 |
| 6 | 903 | 5 | 17 |
| 7 | 30773 | 7 | 31 |

The zero mask (every non-spine arc points backward) attains every displayed minimum. Exact histogram by clique size:
```json
[{"n":3,"hist":{"1":1}},{"n":4,"hist":{"2":5}},{"n":5,"hist":{"4":18,"5":11,"6":13,"7":8}},{"n":6,"hist":{"5":17,"7":30,"8":92,"9":38,"10":66,"11":133,"12":223,"13":66,"14":41,"15":74,"16":22,"18":86,"19":15}},{"n":7,"hist":{"7":31,"9":58,"10":27,"12":218,"13":54,"15":215,"16":197,"17":120,"18":266,"19":587,"20":401,"21":378,"22":488,"23":94,"24":931,"25":1311,"26":438,"27":1339,"28":756,"29":479,"30":613,"31":1642,"32":790,"33":1435,"34":1437,"35":1364,"36":876,"37":844,"38":870,"39":1213,"40":1289,"41":557,"42":741,"43":1064,"44":685,"45":1183,"46":1474,"47":750,"48":413,"49":249,"50":870,"51":438,"52":588,"53":159,"54":151,"55":465,"59":57,"60":159,"73":9}}]
```

Replay (Python 3, no libraries):
```python
from collections import Counter
for n in range(3,8):
    E=[(i,j) for i in range(n) for j in range(i+2,n)]
    hist=Counter()
    for b in range(1<<len(E)):
        A=[0]*n
        for i in range(n-1): A[i]|=1<<(i+1)
        for h,(i,j) in enumerate(E):
            if (b>>h)&1: A[i]|=1<<j
            else: A[j]|=1<<i
        R=1<<(n-1)
        while True:
            V=R
            for i in range(n):
                if (V>>i)&1: R|=A[i]
            if R==V: break
        if R!=(1<<n)-1: continue
        C=[]
        def walk(s,v,M,k):
            if k>=3 and k%2 and (A[v]>>s)&1: C.append(M)
            for w in range(s+1,n):
                if not ((M>>w)&1) and ((A[v]>>w)&1):
                    walk(s,w,M|(1<<w),k+1)
        for s in range(n): walk(s,s,1<<s,1)
        tri=[m for m in C if m.bit_count()==3]
        def clique(i,L):
            if i==len(tri): return len(L)
            a=clique(i+1,L)
            if all(v&tri[i] for v in L):
                a=max(a,clique(i+1,L+[tri[i]]))
            return a
        hist[len(C)-len(tri)+clique(0,[])]+=1
    print(n, sum(hist.values()), min(hist), hist[min(hist)])
```

For efficient replay replace the naive clique recursion by pruning any branch with len(L)+len(tri)-i at most the current best. The JavaScript execution used this pruning. Independent replay confirmed all five minima and the chart counts 1,5,50,903,30773.

## Connections and limits

- [Prior literal disjointness versus trace](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) separates named support and cycle multiplicity.
- [Forbidden 2-path fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md) cautions that induced local obstructions, not total counts, decide the threshold.
- [Component sum versus product](https://github.com/eliottcassidy2000/math/commit/91f1d3b30c79c6130dc722769592a8ee3c64ef7c) is the precise SCC product move.
- [Peer bounded-return strand compiler](https://github.com/eliottcassidy2000/each-problem/commit/f2e973890924fca40816f577d11b43c06450f9d8) keeps the physical endpoints when counting cycles. Here the zero-mask graph's interval cycles make clique counting a Helly problem; whether that founder minimizes clique number at every order remains open.
- [Chan–Pak prime-family reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/ac9b4bfee56bc8e5ba9911f53248559976683018) establishes separate global H=7 and 21 exclusion and the remaining prime families. No proof of their realization arises from the small clique result.
