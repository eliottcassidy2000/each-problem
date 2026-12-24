# Seven-site perfection change under triangle reversal cannot preserve the named deletion count deck

Motivation: [one reversal preserves 151 paths and scores but changes perfection](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) and [seven-site antihole classification](https://github.com/eliottcassidy2000/each-problem/commit/f23756e42a1935cf0a35dd77f68c7a35aa9ddfe2). Exact finite theorem, no extrapolation to larger hosts.

For a 7-tournament T and directed triangle C, denote reversal by T'. If all three deletion counts H(T-v), v in C, agree with the corresponding T' counts, then their odd-cycle conflict graphs have the same perfection status. In fact among every reversal toggling perfection, at least one of those three marked cards changes. Among toggles with H(T)=H(T'), at least TWO of the seven named cards change. Both bounds are finite-exact; the latter is sharp.

## Census
By relabeling any directed triangle can be 0->1->2->0. Let convention be lexicographic bits i<j, one iff i->j. Fixed triangle occupies bits (0,6,1) with signs (1,1,0); reversal mask = 67? Explicit indices: (0,1)=0, (0,2)=1, (1,2)=6, so XOR is 1+2+64=67. All other 18 bits independently free. Inspect each of 262,144 pairs exactly once. (Both orientations of a fixed triangle form a pair; relabeling covers every triangle in every tournament.)

Use exact subset DP: dp[{v},v]=1; dp[S union {w},w]+=dp[S,v] along v->w. Count H as sum of final full-support row. Precompute H for all 2^15 six-vertex masks; remove an individual vertex by projecting the remaining lexicographic arc bits into its six-card mask. This table makes every named deck comparison exact. At order7, long odd cycles conflict with all others, so perfection is equivalent to bipartiteness of the graph on directed triangles joined iff disjoint (triangle-free compatibility graph). This is the peer's proved equivalence, used here with independent direct bipartite BFS, not a guessed antihole list.

Counts:
- 262,144 fixed-triangle pairs.
- 6,208 preserve the three triangle-vertex deletion counts.
- 5,056 preserve all seven named deletion counts; all also preserve H.
- 23,952 change perfection, of which NONE preserve all three triangle-vertex counts.
- 3,024 change perfection AND preserve H.
- Among these 3,024 the histogram of (#changed triangle cards, #changed other cards) is:

| triangle | other | pairs |
|---:|---:|---:|
|1|3|288|
|2|0|288|
|2|2|288|
|2|3|576|
|2|4|288|
|3|0|144|
|3|2|720|
|3|3|288|
|3|4|144|

Therefore a sharp two-card minimum is realized by 288 pairs. The peer's specific 733574->729484 reversal of 024 has deletion vectors (41,43,33,33,33,43,41) and (41,41,41,23,23,45,41), exactly five changed.

A smallest-change witness in the fixed 012 chart has masks 1961293,1961230, H=153, imperfect before and perfect after, named deletion difference after-minus-before (-6,+10,0,0,0,0,0). The XOR is 67 as above, scores preserved by triangle reversal. Thus all four outside cards can be invisible, but not all three cards inside the flipped triangle. The entire-vector test is essential.

## Compact replay (Python, exact)
```python
from itertools import combinations
E=list(combinations(range(7),2)); I={e:i for i,e in enumerate(E)}
F=sum(1<<I[e] for e in [(0,1),(0,2),(1,2)])
P=(1<<I[0,1])|(1<<I[1,2])
def H(m,n):
    A=[0]*n
    for k,(i,j) in enumerate(combinations(range(n),2)):
        if m>>k&1: A[i]|=1<<j
        else: A[j]|=1<<i
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for S in range(1,1<<n):
        for i,a in enumerate(dp[S]):
            if a:
                for j in range(n):
                    if A[i]>>j&1 and not S>>j&1: dp[S|1<<j][j]+=a
    return sum(dp[-1])
h6=[H(m,6) for m in range(1<<15)]
proj=[[k for k,e in enumerate(E) if v not in e] for v in range(7)]
def deck(m): return [h6[sum(((m>>k)&1)<<j for j,k in enumerate(p))] for p in proj]
T=[]
for i,j,k in combinations(range(7),3):
    a=(1<<I[i,j])|(1<<I[j,k]); b=1<<I[i,k]
    T.append((a,b,(1<<i)|(1<<j)|(1<<k)))
def bad(m):
    t=[s for a,b,s in T if m&(a|b) in (a,b)]
    c=[0]*len(t)
    for i in range(len(t)):
        if c[i]: continue
        c[i]=1; Q=[i]
        for u in Q:
            for v in range(len(t)):
                if t[u]&t[v]: continue
                if c[u]==c[v]: return True
                if not c[v]: c[v]=-c[u]; Q.append(v)
    return False
from collections import Counter
other=((1<<21)-1)^F
m=other; total=near=full=tog=neutral=0; hist=Counter()
while True:
    x=m|P; y=x^F
    dx,dy=deck(x),deck(y)
    A=sum(dx[i]!=dy[i] for i in range(3))
    B=sum(dx[i]!=dy[i] for i in range(3,7))
    total+=1; near+=A==0; full+=A+B==0
    if bad(x)!=bad(y):
        tog+=1
        assert A>0
        if H(x,7)==H(y,7): neutral+=1; hist[A,B]+=1
    if not m: break
    m=(m-1)&other
assert (total,near,full,tog,neutral)==(262144,6208,5056,23952,3024)
assert min(a+b for a,b in hist)==2
assert hist[2,0]==288
```
The actual run used equivalent integer subset DP in Javascript and precomputed two half-mask projections, avoiding repeated Python bit loops. No hypothesis about a general deck reconstruction theorem is assumed.
