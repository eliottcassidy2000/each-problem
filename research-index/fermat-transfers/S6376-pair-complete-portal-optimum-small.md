# S6376: Exact portal overhead for two through five pair-complete originals

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/closing_arc_order_two_portal_reset_20261130/README.md), pinned 2026-11-30.

Status: finite exact census with matching lower and upper witnesses.

Specialize the reset to m originals with every unordered original pair requested, so the safe digraph has no edges and k=m. Any fixed frame ends at originals and must avoid every requested pair. At least m-1 new vertices are required. If t=m-1, the frame must alternate original,new,...,original, so new-new arcs are irrelevant. A binary m×t matrix of cross arcs, with bit (i*t+j) indicating original i→new j, fully determines the possible unordered endpoint pairs. Exhaustion gives maximum 1,2,5 for m=2,3,4 at t=m-1, while m=5 admits all 10 pairs at mask 74906. For m=3,4 take t=m, orient new vertices transitively, use masks 74 and 4660 respectively; each enables every endpoint pair. Thus the exact minimum extra counts for m=2,3,4,5 are respectively 1,3,4,4 (the all-order upper is m+1). No arbitrary larger-m extrapolation.

Exact replay:
```python
def count(m,t,mask,transitive=False):
    n=m+t
    pairs=set()
    def dfs(v,S,a):
        if S==(1<<n)-1:
            if v<m and a!=v: pairs.add(tuple(sorted((a,v))))
            return
        for u in range(n):
            if S>>u&1: continue
            if v<m<=u: ok=(mask>>(v*t+u-m))&1
            elif u<m<=v: ok=1-((mask>>(u*t+v-m))&1)
            else: ok=transitive and m<=v<u
            if ok: dfs(u,S|1<<u,a)
    for a in range(m): dfs(a,1<<a,a)
    return len(pairs)
assert count(2,1,1)==1
assert max(count(3,2,b) for b in range(1<<6))==2
assert max(count(4,3,b) for b in range(1<<12))==5
assert count(3,3,74,True)==3
assert count(4,4,4660,True)==6
assert count(5,4,74906)==10
```
This is a finite exact answer for all-requested originals, not an optimal reset for arbitrary old data.
