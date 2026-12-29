# Seven-site physical fixed-spine covering rank is 12; four optimal faces
Source [mac-mini S81](https://github.com/eliottcassidy2000/math/commit/5f33595c46d69dabc2e91dac2b89bc3e1f8e4bd6). The archived skip-2 fixed diagonal n7 covered454/456, with rank11 conjectured. Exact exhaustive relabeling census proves NO 11-dimensional coordinate face covers all456. Of all 3640 faces fixing three of the 15 physical tile bits, precisely FOUR cover all classes, obtained by fixing any three of the four distance-three arcs in the spine direction. Thus min coordinate dimension12, and full classification of optimal faces in this fixed spine. The sole best 11-face (454 classes) fixes all four distance-three arcs in spine direction. Arbitrary-arc faces (not necessarily containing a fixed spine) and non-coordinate affine subspaces are not covered.

Replay algorithm (zero-based labels lex ordered, bit1 means i→j for i<j, fixed spine descending):
```python
from collections import deque
from itertools import combinations
n=7
P=list(combinations(range(n),2)); E=[e for e in P if e[1]-e[0]>=2]
I={e:i for i,e in enumerate(P)}
maps=[]
for k in range(n-1):
    p=list(range(n)); p[k],p[k+1]=p[k+1],p[k]
    maps.append((1<<I[k,k+1],[1<<I[tuple(sorted((p[i],p[j])))] for i,j in P]))
def apply(x,b,M):
    while x:
        bit=x&-x; x^=bit; b^=M[bit.bit_length()-1]
    return b
orbit=[0]*(1<<21); ct=0
for x in range(1<<21):
    if orbit[x]:continue
    ct+=1; orbit[x]=ct; q=deque([x])
    while q:
        y=q.popleft()
        for b,M in maps:
            w=apply(y,b,M)
            if not orbit[w]: orbit[w]=ct; q.append(w)
assert ct==456
v=[orbit[sum(1<<I[e] for i,e in enumerate(E) if x>>i&1)] for x in range(1<<15)]
assert len(set(v))==456
best={3:0,4:0};win=[];best11=[]
for fix in range(1<<15):
    d=fix.bit_count()
    if d not in (3,4):continue
    free=32767^fix; b=fix
    while True:
        x=free; seen=set()
        while True:
            seen.add(v[x|b])
            if not x:break
            x=(x-1)&free
        best[d]=max(best[d],len(seen))
        if len(seen)==456:win.append((d,fix,b))
        if d==4 and len(seen)==454:best11.append((fix,b))
        if not b:break
        b=(b-1)&fix
assert best=={3:456,4:454}
assert win==[(3,1090,0),(3,8258,0),(3,9218,0),(3,9280,0)]
assert best11==[(9282,0)]
```
Exact JS replay via adjacent-transposition orbit BFS on all 2^21 masks and 25,480 faces. This confirms the archive's later n7 rank12 conclusion with full optimal-face uniqueness description. Monotonic extension rules out smaller physical faces. It also distinguishes the prior rank-seven half-address cover of 88 SC classes from all-class physical coverage.