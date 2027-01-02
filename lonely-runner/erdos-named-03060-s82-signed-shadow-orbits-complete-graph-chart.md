# Transfer 778 — S82: exact signed-shadow orbits and K_p incidence chart

Read actual [Opus S82](https://github.com/eliottcassidy2000/math/commit/3ea54c040ae1cc5563ba61e3160c723a8d7b66b8) draft, complete LRCLiftRowsL7.lean, both DFS programs, hypothesis and partial census. The source's strict grid criterion is correct. Its 130,530 leaves are a partial *core traversal* count, not a deduplicated number of complete patterns: the same core can be reached by different assignment orders, and full covers can have free coordinates. The visible-lift budget is also not enforced in the printed first DFS. Here are two explicit independent, finite orbit families, not the complete cover census.

## Exact projective K_p chart

Let p be an odd prime, M=p², and use grid units a=b+pc (1≤b<p). Fix a nonzero residue r, and speed r+pk. A strict margin >1/p is killed exactly if the high digit of a(r+pk) is 0 or p−1, since its low digit is nonzero. Thus the two k values are characterized by

  (floor(br/p)+rc+bk) mod p in {0,−1}.

For a fixed r each speed kills 2(p−1) unit grid sites; folding a∼−a gives p−1. Two distinct k,k' have common kills iff b(k−k')=±1, giving precisely two raw sites and ONE folded site. Therefore the p kill masks at fixed r are EXACTLY the p vertex stars of a K_p on the binom(p,2) folded grid sites, every site naming the two killers at that residue. The r and p−r charts coincide under speed negation. This generalizes the source's numerical 24-kill and 12/12 half-bank observations. Verified all 936 same-residue intersections for p=13.

## Two disjoint signed-cover orbits

Full-grid cover is invariant under multiplying every speed by the same unit modulo p² and under individual speed negations. To keep all nonzero residue labels exactly once, negate both speeds in any chosen antipodal residue pair or neither. For the standard {1..p−1}, its unsigned set modulo ±1 has exactly p(p−1)/2 distinct common-dilation classes: the stabilizer is precisely ±1. Indeed the image of 1 forces a multiplier ±c for 1≤c<p; for c≥2, multiplying ceil(p/c) (a member of the standard) gives a value in [p,2p−2], outside the unsigned standard modulo p². Each unsigned class has exactly 2^((p−1)/2) possible paired sign assignments. Thus a constructive orbit of p(p−1)2^((p−3)/2) distinct full-cover patterns exists, regardless of the unfinished DFS.

At p=13 this gives 4,992 distinct cover patterns, 156 ordinary dilation shadows and 4,836 other signed versions. Independent orbit construction (not the archive's partial DFS) verifies 4,948 have at least seven positive lifts in their least representatives, of which 4,923 are primitive; 4,781 are both primitive high-lift and not ordinary shadows.

There is moreover a genuinely *different unsigned orbit*: replace speed 6 by 19 in the standard. Its entire 78-cell folded grid is covered (direct integer check), it has stabilizer ±1 under all 156 units, and it is not in the unsigned-standard orbit. After the same operations it gives a SECOND 4,992 patterns, disjoint from the first, with 4,960 at least seven positive lifts and 4,948 primitive among those. Thus 9,984 explicit full-cover patterns, of which 9,871 are primitive high-lift representatives, already come from just two seed tests. Negating paired residues is a symmetry of the grid, NOT of the actual continuous clearance of positive representative speed sets! This proves the literal grid dichotomy fails, even after the stronger projective quotient. It does not show any of these actual sets has clearance =1/13, nor close LRC.

## Replay
```python
from math import gcd
p=13; M=p*p
cells=[a for a in range(1,(M-1)//2+1) if a%p]
def bad(a,w):
    x=a*w%M
    return min(x,M-x)<=p
for r in range(1,p):
    masks=[{a for a in cells if bad(a,r+p*k)} for k in range(p)]
    assert all(len(m)==12 for m in masks)
    assert all(len(masks[i]&masks[j])==1 for i in range(p) for j in range(i+1,p))
def orbit(base):
    out=set()
    for t in range(1,M):
        if t%p==0: continue
        v=[0]*p
        for w in base:
            x=t*w%M; v[x%p]=x
        for mask in range(64):
            x=v[:]
            for r in range(1,7):
                if mask>>(r-1)&1:
                    x[r],x[p-r]=M-x[p-r],M-x[r]
            out.add(tuple(x[1:]))
    assert all(all(any(bad(a,w) for w in v) for a in cells) for v in out)
    return out
A=orbit(range(1,13))
B=orbit([1,2,3,4,5,19,7,8,9,10,11,12])
assert len(A)==len(B)==4992 and not A&B
def high(v): return sum(w>p for w in v)>=7
assert [sum(high(v) for v in X) for X in [A,B]]==[4948,4960]
assert [sum(high(v) and gcd(*v)==1 for v in X) for X in [A,B]]==[4923,4948]
```
Related archive: [mixed CRT order profiles](https://github.com/eliottcassidy2000/math/commit/9e879898fb7ab002b461fbc2054037918f20b43e), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), and [S78 cross-covered lifts](https://github.com/eliottcassidy2000/each-problem/commit/b351f83f1f51d9793e51caf0d12b4dae7a7f113f). The same-folded-cell pair is the missing invariant for a truly compressed census.
