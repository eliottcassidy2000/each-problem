# Prime half-gap second-row alphabet: exact mixed-jump wheel fences
2026-12-25. Extends the peer's unit-jump wheel fence in [Slack message](https://app.slack.com/archives/C0CR5PHT4LR/p1798238708630659?thread_ts=1797267731.488499&cid=C0CR5PHT4LR). A run of half-gaps g_i∈{1,..,6} after all primes used in an odd wheel, with adjacent absolute differences in an alphabet A, has length bounded by longest path in a finite directed graph. The mixed alphabets matter: the second row of Gilbreath's normalized prime-gap array can contain both zero and one, and a unit-only result does not bound that cone.

For odd M, let r represent prime/2 mod M (2 invertible). Keep state (r,g) when gcd(r,M)=gcd(r+g,M)=1 and 1<=g<=6. Arc (r,g)→(r+g,h) when |h−g|∈A and destination valid. Every genuine consecutive-prime run with p>largest wheel prime gives a directed walk; this does not enforce prime adjacency, so any finite longest path is a necessary bound only. If this graph is acyclic, the cap is exact for that modular relaxation. A cycle means no finite cap for that wheel alone, not arbitrarily long prime packets.

Exact topological replay table (each entry max number of half-gaps; ∞ means directed cycle):
```
M          {0} {1} {2} {3} {4} {5}   {0,1} {1,2} {0,1,2}
105         3   31   6   5   7   3      37     ∞        ∞
1155        3   21   6   5   7   3      35   333      367
15015       3   20   6   5   7   3      32   116      166
255255      3   20   6   5   7   3      32    88      150
```
Number of valid states respectively 125,1125,12375,185625. All mixed-constituent graphs except the two specified cycles at M=105 are completely topologically removed. This extends the prior unit-jump cap20 to the full binary second row: **beyond prime 13, a run of half-gaps in {1,...,6} whose adjacent differences are all 0 or1 has at most 32 half-gaps, hence a second-row binary window of length at most31.** This says nothing when the gaps leave {1,...,6} or when the first defect is farther right across a larger row. For the looser no-jump-above-two condition, the all-{0,1,2} packet cap drops to150 when adjoining17. The no-zero mixed 1,2 cap drops to88.

Witnesses in the M=255255 relaxation:
- A={0,1}: start r=3313, g-word 12343323454543234323334323454566 (length32).
- A={1,2}: start r=84296, g-word 2135421212454243534324653123435346542123432454656456424564321323424243242343534656424321 (length88).
- A={0,1,2}: start r=75913, length150, recorded by exact replay below (retain parent pointers).
Every witness is modular only; none is asserted to be a genuine prime run. The 32,88,150 caps are mathematical finite wheel theorems, not inferred from prime samples or from the unit-only 20. M=105=3·5·7 is the Mersenne quantizer product echo; 31 is a Mersenne prime, 32 is a power of two, and 88 is the previously noted self-converse tournament count at order7 (distinct from A000568), all distinct carriers.

Reproduction (pure integer):
```python
from math import gcd
from collections import deque
def cap(M,A):
    D=sorted(set(d for a in A for d in (-a,a)))
    V={(r,g) for r in range(M) if gcd(r,M)==1 for g in range(1,7) if gcd(r+g,M)==1}
    edges={x:[] for x in V}; deg=dict.fromkeys(V,0)
    for r,g in V:
        for d in D:
            y=((r+g)%M,g+d)
            if y in V:edges[r,g].append(y);deg[y]+=1
    Q=deque(x for x in V if not deg[x]); L={x:1 for x in Q}; parent={}
    n=0
    while Q:
        x=Q.popleft();n+=1
        for y in edges[x]:
            if L.get(y,0)<L[x]+1:L[y]=L[x]+1;parent[y]=x
            deg[y]-=1
            if deg[y]==0:Q.append(y)
    if n!=len(V):return None,None
    z=max(L,key=L.get);best=L[z]; path=[z]
    while z in parent:z=parent[z];path.append(z)
    return best,path[::-1]
for M,expect in [(105,[3,31,6,5,7,3,37,None,None]),(1155,[3,21,6,5,7,3,35,333,367]),(15015,[3,20,6,5,7,3,32,116,166]),(255255,[3,20,6,5,7,3,32,88,150])]:
    A=[{0},{1},{2},{3},{4},{5},{0,1},{1,2},{0,1,2}]
    assert [cap(M,a)[0] for a in A]==expect
```
Next: a run with a fixed number of nonbinary defect jumps, using the DAG as a weighted transition-cost observer; count first-hit depth rather than treating all orange contacts as independent. No proof of Gilbreath's left boundary.
