# Capacity mergers with two different primes and unit cards at every vertex

The [prime-capacity theorem and its 13² example](https://github.com/eliottcassidy2000/each-problem/commit/c089f52d1053e27247cec168465b5706840d4d7d) admit genuinely mixed merger witnesses. Write $H$ for the directed Hamilton path count. Start with the transitive order on labels $0,\ldots,n-1$ and reverse just the unordered pairs in the table.

|$n$|$H$|Reversed pairs|Individual deletion counts in label order|
|---|---|---|---|
|12|$481=13\cdot37$|04, 38, (7,11)|89, 285, 285, 45, 49, 281, 281, 49, 45, 285, 285, 89|
|13|$949=13\cdot73$|03, 28, (7,12)|305, 483, 51, 161, 517, 517, 517, 53, 45, 525, 525, 525, 101|
|13|$943=23\cdot41$|04, 36, 68, (7,12)|167, 555, 555, 135, 97, 557, 153, 49, 261, 515, 515, 515, 87|

Each board is strong: consecutive edges still go forward and every prefix cut has a backward arc. **Every single deletion is coprime to both primes.** By [Busch, Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf), a strong component with $h$ paths has at most $1+\lfloor 3\log_5 h\rfloor$ sites. In a split realization its two nontrivial components have counts the two primes, by the ordered-product rule for strong components. Their individual order caps sum to the displayed order, and each is attained by the cited prime bank. For a single strong component the logarithmic cap cannot exceed that sum. Thus the examples tie the split witnesses for **maximum occupied sites**, and any one named deletion distinguishes them from any split realization on the same sites, since an untouched factor divides the split card. The replay below counts all paths exactly by their last vertex; no completeness of the search for witnesses is claimed.

## Pair valuations reconstruct all components under a local hypothesis

Let $D(S)=H(T-S)$ and put an edge $uv$ if for some prime $p\mid H(T)$ the valuations of $H(T)D(\{u,v\})$ and $D(\{u\})D(\{v\})$ differ. There are no cross-component edges by ordered multiplication. Suppose each nontrivial strong component $C$ has just **one** anchor $u$ for which $\gcd(H(C-u),H(C))=1$. Then the connected components of this edge graph are exactly the original SCCs. There is no restriction on sharing primes between components.

Indeed $H(C-v)<H(C)$ for every $v$ in a nontrivial component, by [strict deletion](https://github.com/eliottcassidy2000/each-problem/commit/cdf290fa951b657fb6086d804c54efc4c16395a7). Thus some $p\mid H(C)$ has $v_p(H(C-v))<v_p(H(C))$. For $v\ne u$, the product of the two single-deletion counts inside $C$ has valuation strictly below $v_p(H(C))$ by the anchor property. The full count times the double deletion has valuation at least that high. All other component contributions cancel in the comparison. Hence the anchor is joined to everyone in $C$. If every site is an anchor the graph is a union of cliques.

This gives a degree-two decoder on arbitrary ordered sums of the three displayed boards, the cited 13² board and all strong prime-count boards. In particular it handles **all** capacity maximizers of $p^a$ for any saturated prime with $1+\lfloor3\log_5p\rfloor-3\log_5p>1/2$, since the capacity theorem forces prime components there. It does not assume arbitrary merged boards have an anchor. The ordering between components is invisible to all deletion counts.

## Exact replay

The last row is the cited 169 board with labels 4 and 5 interchanged to put its Hamilton spine in increasing order.

```python
from math import gcd
rows = [
 (12,481,[(0,4),(3,8),(7,11)]),
 (13,949,[(0,3),(2,8),(7,12)]),
 (13,943,[(0,4),(3,6),(6,8),(7,12)]),
 (10,169,[(0,4),(3,9)])]
for n,H,back in rows:
    assert all(j-i>=2 for i,j in back)
    assert all(any(i<=k<j for i,j in back) for k in range(n-1))
    N=1<<n
    D=[[0]*n for _ in range(N)]
    for i in range(n): D[1<<i][i]=1
    for S in range(1,N):
        for i,t in enumerate(D[S]):
            if not t: continue
            for j in range(n):
                if S>>j&1: continue
                if (i<j)^((min(i,j),max(i,j)) in back):
                    D[S|1<<j][j]+=t
    cards=[sum(D[(N-1)^(1<<i)]) for i in range(n)]
    assert H==sum(D[-1]) and all(gcd(x,H)==1 for x in cards)
    print(H,cards)
```
