# HYP-1732 / OPEN-Q-053 is false: an eleven-vertex pair-partner counterexample

Source: [monad-compute S1](https://github.com/eliottcassidy2000/math/commit/8cceb3626e64ab5640d74f07b6385a3b71247537) tested 132,604,306 pair-partner choices at n=7,8,9, all satisfying the proposed inequality. The [actual archived test](https://github.com/eliottcassidy2000/math/blob/8cceb3626e64ab5640d74f07b6385a3b71247537/04-computation/hyp1732_large_sample_monad_s1.py) compares alpha2 with p(m-p) for C* in a different maximum pair and outside S. Here the same test fails, with an explicit eligible C*. It is a disproof of the stronger pair-partner claim / proposed interlacing route, **not** of TRRT (the archive notes a separate Turán proof in degree two), and not of the claim that some appropriately chosen partner might work.

Board. Vertices 0,...,8 induce the increasing transitive tournament. Site a=9 beats exactly 5,7 among the nine old sites. Site b=10 beats exactly 0,5,7,8 among them. The remaining core arc is 10→9.

Every directed cycle meets a or b, so there cannot be three vertex-disjoint cycles. Exact directed cycle enumeration yields 54 odd cycles and 57 disjoint pairs, hence alpha(Omega)=2. Multiple directed cycles on one vertex support, if present, count separately as in the source.

The named cycles are
- C*=(0,1,2,3,5,6,10), directed cyclically;
- D=(7,8,9), directed cyclically;
- E=(0,1,2,3,4,6,10), directed cyclically.

C* has exactly ONE disjoint odd cycle, D. Take the maximum pair S={D,E} and the distinct maximum pair {D,C*}; their shared member D is in S, so the original test necessarily picks C* outside S, regardless of ordering. Now p=1, m=54, and alpha2=57>53=p(m−p). The exact quadratic is I(Omega,x)=1+54x+57x²; at x=−1 it equals 4>0. The disjointness-degree multiset is 0^25,1^9,2^8,4^8,8²,16¹,25¹, giving the independent degree-sum check 114=2·57. All larger n admit the same counterexample by adjoining singleton transitive sources or sinks, which create no new cycles.

Independent literal Python replay (no optimization, no probabilistic step):

```python
from itertools import combinations
from collections import Counter
L=9; n=11
A=[[False]*n for _ in range(n)]
for i,j in combinations(range(L),2): A[i][j]=True
for c,outs in [(9,{5,7}),(10,{0,5,7,8})]:
    for i in range(L):
        A[c][i]=i in outs
        A[i][c]=not A[c][i]
A[10][9]=True
cycles=[]
for s in range(n):
    def dfs(path):
        j=path[-1]
        if len(path)>=3 and len(path)%2==1 and A[j][s]:
            cycles.append(tuple(path))
        for k in range(s+1,n):
            if k not in path and A[j][k]: dfs(path+[k])
    dfs([s])
sets=[set(c) for c in cycles]
assert all(9 in S or 10 in S for S in sets)
pairs=[(i,j) for i,j in combinations(range(len(cycles)),2) if sets[i].isdisjoint(sets[j])]
assert len(cycles)==54 and len(pairs)==57
adj=[[] for _ in cycles]
for i,j in pairs:
    adj[i].append(j); adj[j].append(i)
assert Counter(map(len,adj))==Counter({0:25,1:9,2:8,4:8,8:2,16:1,25:1})
C=(0,1,2,3,5,6,10); D=(7,8,9); E=(0,1,2,3,4,6,10)
i,j,k=map(cycles.index,[C,D,E])
assert adj[i]==[j] and k in adj[j]
assert 57>1*(54-1)
```

Search method: instead of uniform random high-order tournaments (almost never alpha=2), use a two-core transitive deletion family. A one-core odd cycle corresponds to an even nonempty subset of the transitive bulk satisfying the two endpoint arcs. For both-core cycles, split the bulk into two disjoint sorted path subsets, and require their total size odd. Subset-zeta transforms on the bulk give all disjoint partners and total odd-cycle count in O(L2^L) operations per founder. This finds the failure for L=9 with core outmasks 160 and 417, last core arc b→a. The literal DFS above is the independent verification. We do not claim minimality among arbitrary tournaments.
