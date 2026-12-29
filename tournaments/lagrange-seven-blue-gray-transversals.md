# All three optimal blue faces have cyclic class transversals

The [seven-site half-address census](https://github.com/eliottcassidy2000/each-problem/commit/c366b140d458541ce495d88f23b0e5464bec9fad) gives precisely three rank-seven coordinate faces covering all 88 self-converse classes. Each admits a simple closed sequence of length exactly 88, visiting each class once and changing one half-address coordinate at a time. Length 88 is information-theoretically minimal. A changed half-address coordinate means one or two physical arc changes according to its orbit size, not always one physical flip; the displayed tours cost 132, 164 and 164 physical flips, not claimed minimal in that metric. Each face has 68 singleton fibers and 20 triple fibers, and its two cube parities each contain 44 classes with no mixed-parity class within the face.

If a chart must cover every marked invariant ordered-spine orbit, rather than select one spine per unmarked class, rank nine is necessary and sufficient. Two labeled addresses represent isomorphic ordered-spine objects only when equal, because a spine-preserving isomorphism sends the vertex at each position to the vertex at that position. In the fixed chart the reversing involution is determined by that order. Thus all 512 addresses are different marked objects.

## Literal masks and verifier

~~~python
from itertools import permutations
P=[(i,j) for i in range(7) for j in range(i+1,7)]
E=[(i,j) for i,j in P if j-i>=2]
O=[0,1,2,3,4,5,6,7,3,8,6,2,5,1,0]
I={e:k for k,e in enumerate(P)}
maps=[]
for p in permutations(range(7)):
    b=0
    flips=[0]*9
    for i,j in P:
        if p[i]>p[j]: b^=1<<I[p[j],p[i]]
    for (i,j),k in zip(E,O):
        flip=1<<I[tuple(sorted((p[i],p[j])))]
        b^=flip
        flips[k]^=flip
    maps.append((b,flips))
def canon(x):
    ix=[i for i in range(9) if x>>i&1]
    def permuted(b,flips):
        for i in ix: b^=flips[i]
        return b
    return min(permuted(b,f) for b,f in maps)

v=list(map(canon,range(512)))
assert len(set(v))==88
data=[
  (439,72,132,[72,200,456,472,504,506,510,494,490,488,360,376,344,88,120,104,232,234,202,458,330,74,106,110,238,206,462,478,350,346,347,351,335,331,459,475,474,218,219,203,235,239,495,367,363,362,378,379,383,511,479,223,207,463,461,493,509,477,349,381,365,333,77,205,221,93,125,127,255,253,237,109,111,79,75,91,95,94,90,122,250,248,216,217,473,457,329,328]),
  (475,36,164,[295,39,47,45,44,60,61,63,55,53,117,119,127,125,124,108,109,111,110,102,103,101,100,228,229,231,230,238,239,237,236,252,253,255,247,183,191,189,188,172,173,175,167,165,421,423,431,429,428,444,445,447,439,503,502,510,511,509,508,492,493,495,494,486,487,485,357,356,358,359,367,365,364,380,381,383,375,373,309,317,319,311,310,308,316,300,301,303]),
  (477,34,164,[34,35,39,47,43,59,63,62,54,55,51,115,119,127,123,107,111,110,102,103,99,98,226,227,231,230,238,239,235,251,255,247,243,179,183,191,187,171,175,174,166,167,163,419,423,422,430,431,427,443,447,439,435,434,498,499,503,502,510,511,507,491,495,487,483,355,359,367,363,379,383,382,374,375,371,370,306,307,311,310,318,319,315,299,303,295,291,290]),
]
from collections import Counter, defaultdict
w=[O.count(i) for i in range(9)]
for f,b,cost,tour in data:
    assert len(tour)==len(set(tour))==88
    assert len({v[x] for x in tour})==88
    assert all(x&~f==b for x in tour)
    ds=[x^y for x,y in zip(tour,tour[1:]+tour[:1])]
    assert all(d.bit_count()==1 for d in ds)
    assert sum(w[d.bit_length()-1] for d in ds)==cost
    g=defaultdict(list)
    for x in range(512):
        if x&~f==b: g[v[x]].append(x)
    assert Counter(map(len,g.values()))==Counter({1:68,3:20})
    assert all(len({x.bit_count()%2 for x in X})==1 for X in g.values())
    assert Counter(X[0].bit_count()%2 for X in g.values())==Counter({0:44,1:44})
~~~
