# Marked Petersen carrier: strong deletion and a 2025 path floor

Extend the [15-site marked Petersen realization](https://github.com/eliottcassidy2000/each-problem/commit/cb8ca21e790409ff28149ab1630008d67c762216). Each physical vertex is an edge of the Petersen graph, and each marked triangle has the three incident edge names of a Petersen vertex. The ten orientations are independent. Complete all remaining arcs arbitrarily.

If F is a set of deleted physical sites (Petersen edges), put U equal to its endpoint set. Whenever G-U is connected and G[U] has exactly the edges F, every surviving site lies in a complete marked triangle corresponding to G-U. Those cycles meet along a connected pattern, hence the remaining board is strong. All single deletions qualify. Among 105 two-site deletions this sufficient criterion certifies all 30 adjacent pairs and 15 of 75 disjoint pairs. No claim the other cards fail.

The strong 15-site board has H>=1875 by [Busch's theorem](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3). A stronger finite cap certificate gives H>=2025: for each adjacent marked pair let A be their union of five sites. Retain one of those five, deleting the other four to form B of order 11. For every one of the 2^10 orientations of the designated triangles, exactly 60 of the 75 choices of adjacent pair and retained site give strong B in the partial graph of marked triangle arcs alone. Thus A,B are strong, cover the host and share one vertex. Busch's path-merge argument gives H(T)>=H(A) H(B)>=9*225=2025 using his exact minima at 5 and 11. This does not assert the new lower bound is attained.

## Reproducible finite certificate
```python
from itertools import combinations
E=[]
for i in range(5):
    E += [tuple(sorted((i,(i+1)%5))), (i,i+5),
          tuple(sorted((i+5,5+(i+2)%5)))]
T=[{j for j,e in enumerate(E) if i in e} for i in range(10)]
def good(F):
    U=set(v for j in F for v in E[j])
    if any(j not in F and set(e)<=U for j,e in enumerate(E)): return False
    R=set(range(10))-U
    if not R: return False
    S={min(R)}
    while True:
        new=S|{a for a,b in E if b in S and a in R}|{b for a,b in E if a in S and b in R}
        if new==S: return S==R
        S=new
assert all(good({i}) for i in range(15))
assert sum(good(set(f)) for f in combinations(range(15),2))==45
def strong(A,U):
    def reach(transpose):
        S={min(U)}
        while True:
            new=S|{v for v in U if any((v,u) in A if transpose else (u,v) in A for u in S)}
            if new==S: return S==U
            S=new
    return reach(False) and reach(True)
for mask in range(1<<10):
    A=set()
    for i,S in enumerate(T):
        x,y,z=sorted(S)
        if mask>>i&1: y,z=z,y
        A.update([(x,y),(y,z),(z,x)])
    count=0
    for u,v in E:
        cap=T[u]|T[v]
        for x in cap:
            count+=strong(A,(set(range(15))-cap)|{x})
    assert count==60
```
76,800 cap-card checks. This is an unconditional finite marked-carrier result, not a proof of general Chan–Pak or of a Moore graph obstruction.
