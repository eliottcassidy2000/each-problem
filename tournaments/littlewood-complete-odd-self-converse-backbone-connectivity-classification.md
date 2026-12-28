# Complete odd-order classification: the ordinary SC backbone is connected only through order seven

The archived prediction of connectedness at all odd orders has a complete answer: **connected for odd n=1,3,5,7, and disconnected for every odd n>=9**, where the single-vertex case is trivially connected. The [independently audited order-nine witness and finite component census](https://github.com/eliottcassidy2000/proven-conjectures/commit/4290066029715dd8902df060d3d14acd971948ec) verifies n=3,5,7,9. The [support-sensitive rank proof](https://github.com/eliottcassidy2000/each-problem/commit/abbafa2d5c8ca75952046b1f2739933e4b3a9d66) extends disconnection to every odd n>=23. We supply exact sealed-cross-chart witnesses at all six intermediate odd orders n=11,13,15,17,19,21.

Use the same chart convention as the nine-site proof, with tau=(1 2)(3 4)...(n−2 n−1), fixed0. For each orbit of unordered pairs under tau, in lexicographic order, assign a bit to its first edge, bit1 meaning smaller beats larger. Its partner bit is toggled iff tau preserves endpoint order. The intra-pair bits are free; in each listed mask they are initially zero. The other bits are fixed.

### Exact masks

```
[
  {
    "n": 11,
    "mask": "13669188",
    "bits": 30,
    "cycle": [
      0,
      1,
      4
    ],
    "visits": 3113,
    "pruned": 2434,
    "leaf": 1
  },
  {
    "n": 13,
    "mask": "1770779133744",
    "bits": 42,
    "cycle": [
      0,
      1,
      8
    ],
    "visits": 7087,
    "pruned": 5996,
    "leaf": 1
  },
  {
    "n": 15,
    "mask": "11859680318681936",
    "bits": 56,
    "cycle": [
      0,
      1,
      6
    ],
    "visits": 17942,
    "pruned": 15730,
    "leaf": 1
  },
  {
    "n": 17,
    "mask": "690905517838919885392",
    "bits": 72,
    "cycle": [
      0,
      1,
      4
    ],
    "visits": 34533,
    "pruned": 31062,
    "leaf": 1
  },
  {
    "n": 19,
    "mask": "195787775666359284168348976",
    "bits": 90,
    "cycle": [
      0,
      1,
      4
    ],
    "visits": 78597,
    "pruned": 71704,
    "leaf": 1
  },
  {
    "n": 21,
    "mask": "22031852318949672407956414058804",
    "bits": 110,
    "cycle": [
      0,
      1,
      5
    ],
    "visits": 116455,
    "pruned": 107806,
    "leaf": 1
  }
]
```

Each listed fixed triangle survives all choices of free bits, so the chart excludes the transitive class. To verify that no other reversing involution has fewer than two violations, use a *partial involution search*. At every partial matching, every sigma orbit whose endpoints and partners have already been assigned can be tested. Ignore orbit constraints involving either free intra-pair edge of tau; count only fixed-orbit failures. As soon as two are present, all extensions fail sealing, because their already assigned orbit relations can never change. Pruning is thus exact, not a heuristic. Enumerate every possible fixed point, then recursively pair the least remaining label with every other remaining label. Every allowed involution is either pruned with two permanent violations or tested in full.

The following standalone certificate uses only integer arithmetic and the six explicitly listed masks. In particular it does not require reproducing the pseudorandom search that originally found them.
```python
from itertools import combinations
CASES = [
    (11,13669188,(0,1,4),3113,2434),
    (13,1770779133744,(0,1,8),7087,5996),
    (15,11859680318681936,(0,1,6),17942,15730),
    (17,690905517838919885392,(0,1,4),34533,31062),
    (19,195787775666359284168348976,(0,1,4),78597,71704),
    (21,22031852318949672407956414058804,(0,1,5),116455,107806),
]
for n,mask,cycle,expected_visits,expected_pruned in CASES:
    E = list(combinations(range(n),2))
    ix = {e:i for i,e in enumerate(E)}
    tau = tuple(0 if i==0 else i+1 if i%2 else i-1 for i in range(n))
    var = [None]*len(E)
    sign = [0]*len(E)
    free = []
    for e,(i,j) in enumerate(E):
        if var[e] is not None: continue
        f=ix[tuple(sorted((tau[i],tau[j])))]
        var[e]=var[f]=len(free)
        sign[f]=int(tau[i]<tau[j])
        free.append(e==f)
    A=[((mask>>v)&1)^z for v,z in zip(var,sign)]
    a,b,c=(ix[(cycle[0],cycle[1])],ix[(cycle[1],cycle[2])],
           ix[(cycle[0],cycle[2])])
    assert not any(free[var[e]] for e in (a,b,c))
    assert A[a]==A[b] and A[c]!=A[a]
    p=[-1]*n
    visits=pruned=0
    survivors=[]
    def bad_count():
        bad=0
        for e,(i,j) in enumerate(E):
            x,y=p[i],p[j]
            if x<0 or y<0: continue
            f=ix[(min(x,y),max(x,y))]
            if e>=f or free[var[e]] or free[var[f]]: continue
            if (A[e]^A[f])!=int(x<y):
                bad+=1
                if bad>=2: return bad
        return bad
    def dfs():
        global visits,pruned
        visits+=1
        if bad_count()>=2:
            pruned+=1
            return
        if -1 not in p:
            survivors.append(tuple(p))
            return
        x=p.index(-1)
        for y in range(x+1,n):
            if p[y]>=0: continue
            p[x]=y;p[y]=x
            dfs()
            p[x]=p[y]=-1
    for fixed in range(n):
        p[fixed]=fixed
        dfs()
        p[fixed]=-1
    assert survivors==[tau]
    assert (visits,pruned)==(expected_visits,expected_pruned)
```

This proves each chart is sealed, using the established involution reduction: all reversing involutions at odd order have exactly one fixed point, and every self-converse tournament has one by Cauchy's theorem applied to the extension of its odd automorphism group by arc reversal. Any one arc flip can repair at most one fixed-orbit violation for any alternative involution; the only flips retaining tau are intra-pair. Thus the image of each chart is a closed connected component of the ordinary simple self-converse metagraph. The transitive class is outside.

Combining with the two earlier proofs gives the complete odd-order connectivity classification. No assertion is made here about the even orders or about a restricted native marked graph. No Chan–Pak or Collatz resolution follows.

Source [S255 odd-connectivity prediction](https://github.com/eliottcassidy2000/math/commit/f29d731e2b042bc70c885f7aa60e4d7719bc36e3); [old SC backbone](https://github.com/eliottcassidy2000/math/commit/76613231b66a6c262d7e6687ee683c6ac67b3c4d); [native marked blue degree](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/metagraph_native_blue_line_degree_increment_20261210.md). This completes the archived odd-order prediction in the negative at every odd order from nine onward.
