# Order-seven exact collision of the full reversing-involution register

For the two cyclic tournaments on Z/7 with step sets C={1,2,3} and P={1,2,4}, both have precisely the seven reversing involutions x↦c−x. Thus both have κ=1 and the exact same labelled one-factorization after appending an apex, with midpoint (x+y)/2 mod7. Yet they are not isomorphic: the out-neighborhood {1,2,3} of 0 for C is transitive; the out-neighborhood {1,2,4} for P is a directed triangle (1→2→4→1). By translation the distinction holds at every vertex.

Exact enumeration of all 7! permutations gives ordinary and reversing bijection counts (7,7) and (21,21); each has exactly seven reversing involutions. The following dependency-free replay verifies all assertions:

```python
from itertools import permutations
V=range(7)
def bank(S):
    def arc(i,j): return (j-i)%7 in S
    ordinary=[]; reversing=[]
    for p in permutations(V):
        if all(arc(i,j)==arc(p[i],p[j]) for i in V for j in V if i<j):
            ordinary.append(p)
        if all(arc(i,j)!=arc(p[i],p[j]) for i in V for j in V if i<j):
            reversing.append(p)
    inv={p for p in reversing if all(p[p[i]]==i for i in V)}
    assert inv=={tuple((c-i)%7 for i in V) for c in V}
    return len(ordinary),len(reversing)
assert bank({1,2,3})==(7,7)
assert bank({1,2,4})==(21,21)
```

This answers the uniqueness question after the [uniform multiplicity theorem](https://github.com/eliottcassidy2000/each-problem/commit/22575f1bb75d1d31732f61ff84c866d08529c117): even all *named* reversing involutions, not merely their count, can coincide for nonisomorphic tournaments. The type of the ordinary automorphism group or oriented triangle need not coincide. The register is a perfect matching framework, not the orientation data.
