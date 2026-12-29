# Transfer 1514 — stable tie-tail hierarchy and smallest H=7,21 ternary boards

Source [Oracle May2 S1 t(r)ienerments](https://github.com/eliottcassidy2000/math/commit/e6b93311eeb95d9363292ccf8a17bfc0f620cf60). A ternary board has one of x→y, y→x, or x↔y on each unordered pair; its positive-negative map replaces ties by absent edges to give an oriented simple graph. This yields an exact general tail stabilization law and closes the two stated small H witness requests.

## 1. Stable tail with k asymmetric pairs

Let a(n,k) count isomorphism classes of ternary boards with exactly k asymmetric pairs (all others ties). Removing isolated vertices in the associated oriented graph gives a bijection to oriented graphs with k arcs, no isolated vertices, and at most n vertices. Such a core has at most 2k vertices. Consequently for k≥1, a(n,k) is constant for n≥2k and the threshold 2k is sharp: the oriented matching of k edges has 2k nonisolated vertices and first enters at n=2k. (For k=0 the unique all-tie class is immediate.) Padding isolates corresponds to padding universally tied vertices.

Let c_j be the number of weakly connected oriented simple graphs with exactly j arcs (no isolated vertex for j≥1). Multiset decomposition into weak components therefore gives the entire stable tail generating series
Σ_{k≥0} a(2k,k)x^k = ∏_{j≥1}(1−x^j)^{−c_j}.
In particular c1=1, c2=3, c3=10, c4=39; hence the stabilized tail begins
**1,1,4,14,59** at k=0,...,4.

Explicit small component census:
- j1: the oriented edge, one class.
- j2: a path with two arcs, three classes.
- j3: triangle on three vertices (2), and on four vertices path orientations (4) or star orientations (4); total10.
- j4: on four vertices the underlying simple graph is a quadrangle or triangle with pendant edge. Quadrangle orientations modulo its dihedral group number (16+2+4+2+4+4+0+0)/8=4; triangle with pendant edge has one nontrivial automorphism swapping the two other triangle vertices, fixing no orientation, yielding 16/2=8. On five vertices the underlying graph is a tree: path P5 has (16+4)/2=10 orientations modulo path reflection, star K1,4 has 5 (outdegree), and the fork of degree sequence (3,2,1,1,1) has (16+8)/2=12 (swap the two short leaves). Thus c4=12+27=39.
The k4 stable coefficient is 39+10+6+3+1=59, respectively component-size partitions 4,3+1,2+2,2+1+1,1+1+1+1. This is a structural occurrence of 59 (also mentioned in Eliott's prior numerical exploration), not an asserted relation between unrelated sequences.

## 2. Exact smallest order H=7 or H=21

Use lexicographic pair order (01,02,03,12,13,23,...) meaning pairs sorted by first then second endpoint. On four vertices take pair signs
01↔,02↔,3→0,1→2,1→3,2→3.
It has exactly 7 Hamilton paths. On five vertices take
0→1,0→2,3→0,4→0,1↔2,1↔3,1→4,2→3,2→4,3→4.
It has exactly 21. Both have precisely two ties. Exact subset path DP exhausts all ternary boards of orders 2–5:
|order|H=7 labeled boards|H=21 labeled boards|
|---:|---:|---:|
|2|0|0|
|3|0|0|
|4|72 (all 2 ties)|0|
|5|720 (all 2 ties)|1760 (720 with 2 ties,1040 with 3 ties)|
Thus the minimum orders are exactly4 and5, and two ties are necessary at those minimum orders. No claim that two ties are globally necessary when order is unrestricted.
Replay code:
```python
from itertools import product, combinations
def H(n, signs):
    a=[[0]*n for _ in range(n)]
    for (i,j),s in zip(combinations(range(n),2),signs):
        a[i][j]=int(s!=1); a[j][i]=int(s!=0)
    dp=[[0]*n for _ in range(1<<n)]
    for S in range(1,1<<n):
        for j in range(n):
            if S>>j&1:
                R=S^(1<<j)
                dp[S][j]=1 if not R else sum(dp[R][i]*a[i][j] for i in range(n))
    return sum(dp[-1])
for n in range(2,6):
    hist={}
    for s in product(range(3),repeat=n*(n-1)//2):
        h=H(n,s)
        if h in (7,21):
            key=(h,s.count(2))
            hist[key]=hist.get(key,0)+1
    print(n,hist)
assert H(4,[2,2,1,0,0,0])==7
assert H(5,[0,0,1,1,2,2,0,0,0,0])==21
```

The archive's bare positive odd-cycle packing formula does not extend to arbitrary bidirected edges: the two-vertex all-tie board has H=2 but no simple odd cycle, so I(Ω,2)=1. General digraph identities have other terms. The witness/DP theorem counts actual paths without that mistaken extension.

Three archive lenses: [S1 ternary formalization](https://github.com/eliottcassidy2000/math/commit/e6b93311eeb95d9363292ccf8a17bfc0f620cf60), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Peer [Chan–Pak atom bank](https://github.com/eliottcassidy2000/each-problem/commit/492b1753427b019c2f7397ee122a12f3af2445fc) studies forbidden ordinary tournament heights; these witnesses explicitly use ties, so neither solves ordinary Chan–Pak.
