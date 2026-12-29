# Three-vertex-strong tournaments with a unique top odd-cycle pack

Answer the [two-vertex-strong construction's next question](https://app.slack.com/archives/C0CR5PHT4LR/p1798564248581639). For every n=3m>=12 there is a 3-vertex-strong tournament with a unique top odd-cycle pack. For n>=15 the resulting vertex connectivity is exactly 3.

The twelve-site founder on 0,...,11 has outneighbor masks
```
460,1437,248,4080,4065,4035,3970,3840,2564,3079,2309,7
```
where bit j means an arc towards j. It is 3-vertex-strong, its unique triangle factor is (035)(146)(2,7,11)(8,9,10), and the induced shore B={3,...,11} has just one cyclic triangle, (8,9,10). The complete check below uses the masks, not a graph search.

Let A={0,1,2}. Introduce m-4 directed triangles in ordered union E (each earlier triangle points to every later one), and put A→E→B. After any deletion of at most two vertices the remaining founder is strongly connected and each remaining E vertex has an in-neighbor in A and an out-neighbor in B. If E is nonempty deleting A separates it from B in the reverse direction. At order 3m every top pack with m odd cycles must be a triangle factor. A mixed triangle uses one vertex each of A,E,B; a triple with two E vertices cannot be mixed because any given outside vertex sees E uniformly. All triangles internal to E are its original triples. Hence the number of mixed triangles in a factor is divisible by three and at most three. If there are three, all of A and exactly three of B are consumed. The remaining six B vertices need two disjoint directed triangles, but B only had one. Hence no mixed triangle can occur, and the unique founder factor and the ordered E triples are forced. This eliminates the third-port outcome by exhausting the internal B triangle supply, not by forbidding three disjoint return arcs. The top term of the full packing sum is still exactly 2^m.

## Replay (Python 3)

```python
from itertools import combinations
from functools import lru_cache
o = [460,1437,248,4080,4065,4035,3970,3840,2564,3079,2309,7]
V = set(range(12))
arc = lambda i,j: (o[i] >> j) & 1
assert all(not arc(i,i) for i in V)
assert all(arc(i,j)+arc(j,i)==1 for i,j in combinations(sorted(V),2))
T = [v for v in combinations(sorted(V),3)
     if sum(arc(v[i],v[(i+1)%3]) for i in range(3)) in (0,3)]
assert [v for v in T if min(v)>=3] == [(8,9,10)]
masks = [sum(1<<i for i in v) for v in T]
@lru_cache(None)
def covers(S):
    if not S: return ((),)
    bit=S&-S
    return tuple((v,)+tail for v,b in zip(T,masks)
                 if (bit&b) and (b&S)==b for tail in covers(S^b))
assert covers((1<<12)-1) == (((0,3,5),(1,4,6),(2,7,11),(8,9,10)),)
for D in combinations(sorted(V),2):
    S=V-set(D)
    for rev in (False,True):
        seen={min(S)}
        while True:
            R=seen|{v for v in S-seen if
                    any(arc(v,u) if rev else arc(u,v) for u in seen)}
            if R==seen: break
            seen=R
        assert seen==S
```

Two-deletion connectivity implies the smaller deletion cases as well: for any named pair of remaining vertices, extend the deletion set to size two without deleting that pair and use the verified path there.
