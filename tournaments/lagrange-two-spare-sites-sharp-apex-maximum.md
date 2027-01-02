# Sharp finite threshold for maximum top-contact coefficients: two spare sites

Consider k labelled apices, a transitive m-site core, and the absolute degree-$2k$ coefficients from the [contact-forest theorem](https://github.com/eliottcassidy2000/each-problem/blob/fed8f3d41cff712fed22647b03ad8aee47ba8f04/tournaments/lagrange-background-sign-trichotomy-and-top-contact-floor.md). Assume $k\ge1$, $m\ge k+1$, with all apex-core edges variable. Put
$$r=\min(k,m-k),\qquad s=m-k-r.$$

**Theorem.** Every maximum has exactly r nontrivial components after suppressing the apices. Keep just the two endpoints of each such path and the s untouched core sites, in induced order. The following list of endpoint matchings is exact, including all small exceptions. Internal vertices, the lengths of the paths totalling k edges in the suppressed forest, and the names of the apices are free, subject to feasibility and that retained order.

* In the basic family pair the first r sites to the last r, leaving the middle s sites untouched. Use the reverse pairing, optionally exchanging any disjoint adjacent pairs of the assignments. There are $F_{r+1}$ such matchings ($F_0=0,F_1=1$).
* For $s=1$ also take a basic matching with the innermost pair intact and move the singleton immediately outside that pair on either side. This adds $2F_r$.
* For $s=0$, $r\ge2$, also allow the innermost four endpoints to pair consecutively rather than across, with any basic pairing on the exterior. This adds $F_{r-1}$.
* No other maximizers. Thus **$m=2k+2$** is the sharp threshold from which just the basic family remains at every larger order. For $k=1$ the extra $s=1$ cases likewise prevent lowering the threshold.

The maximum magnitude is
$$
\sum_{\pi\in S_r}\ \sum_{j=0}^{p(\pi)}\binom{p(\pi)}j(r+1-2j)^s,
$$
where $p$ counts peaks using zero sentinels at both ends and $0^0=1$.

## 1. Reduce to ordered tokens

A forced alternating contact component is a two-ended block. It may be read upward or downward, once each. Interior sites of that block have no freedom and take no part in comparisons to other blocks. Each untouched core site is a singleton. The magnitude counts orders and orientations of these tokens with **exit less than next entry** throughout. If the component number is c there are c pairs and $m-k-c$ singletons. A path of any prescribed positive length can be realized between its endpoints with arbitrary chosen interior sites, since every internal step goes through a marked apex.

Whenever $c<r$, convert a singleton into a pair by splitting its position into two immediately consecutive positions. This is physically possible by taking one interior site out of a path of length at least two and freely choosing the new endpoint order. Each old arrangement lifts twice since all other tokens compare identically to both new positions. There is at least one arrangement by the contact-forest theorem. Thus c must be r.

## 2. Adjacent exchanges

Write L,H for a pair's low and high endpoint and S for a singleton. Sort the physical positions to $L^rS^sH^r$ by adjacent inversion exchanges, carrying the partner labels with the endpoints. For each exchange only the comparison of the two moved positions changes. A lost arrangement is sent injectively to a gained one as follows (arrows indicate traversal of a pair).
    
| old adjacent positions in physical order | lost consecutive tokens | new consecutive tokens |
|---|---|---|
| $S,L_i$ | $S,i\uparrow$ | $i\downarrow,S$ |
| $H_i,S$ | $i\uparrow,S$ | $S,i\downarrow$ |
| $H_i,L_j$ | $i\uparrow,j\uparrow$ | $j\downarrow,i\downarrow$ |

The internal comparison is now legal. The segment's entry has moved up and its exit down, so no exterior contact is broken. The inverse on affected tokens is unique if legal.

In each row let x and y be the old segment's entry and exit ($x<y$), **as named positions**; the new entry and exit are y and x. Equality holds exactly when no site of a third token lies strictly between them. Indeed an inverse can fail only if a neighboring contact is in that interval. Conversely any such site gives a witness. If it is a low endpoint, put its pair downward immediately before the new segment; if high, put its pair downward immediately after it. A singleton can be put before. This makes the inverse fail. The enlarged segment still starts higher than it ends. To extend it, put all remaining tokens with low endpoint less than this start before it, the others after, each group in increasing order of low endpoints, pairs read downward. For a singleton its low endpoint means the site itself. All connectors are legal and the witness contact remains internal.

## 3. Sort the pairing

In the sorted layout index the pairs by increasing low endpoint. Read those indices in increasing high-end order. If two adjacent entries are $i<j$, exchange their high sites. Only the old arrangement containing $i\uparrow,j\downarrow$ at that seam can be lost. Replace it by $j\uparrow,i\downarrow$: this again gains a legal arrangement with external comparisons relaxed. The same third-token criterion applies with x and y the two low sites. Thus the swap is strict precisely when $j-i>1$.

Sorting the list to decreasing order exchanges every originally increasing pair once. Consequently equality holds exactly if all increasing pairs have consecutive values. This is precisely a decreasing list with disjoint adjacent dimers exchanged: two rising consecutive-value pairs cannot share a label since that would give an increasing pair at distance two. Restoring the disjoint pairs gives the decreasing list. The usual last-site recurrence counts these choices by $F_{r+1}$.

## 4. Undo the neutral moves

Only neutral moves can be undone from an optimal sorted layout. With at least two singletons the last singleton-low or high-singleton exchange would have a second singleton strictly inside the tested interval, and there is no adjacent low-high boundary. With one singleton, the only possible neutral last exchange uses the pair bracketing it immediately. Once the singleton moves outside, crossing a further low or high strictly encloses a third site, and the two adjacent central pair endpoints belong to the same block. With no singleton, an inverse exchange at the central low-high cut is neutral only if the two outer partners immediately flank that cut. These are the innermost four positions in crossed pairing. Undoing the move leaves two consecutive pairs, so neither new low-high adjacency there can be undone. This proves the list.

Finally evaluate the reverse pairing. An upward block needs a smaller low index on both sides when present: two successive upward blocks are impossible, and a neighboring downward block gives exactly the stated comparison. Thus any subset of the peaks can point up. A central singleton has $r+1-2j$ possible insertion slots: each upward block excludes its two incident slots, with no sharing. Within a slot the assigned singletons have one increasing order. This gives the displayed formula.

Independent direct subset recursion over all matchings of r pairs and s singletons gives the following maxima and numbers of maximizing matchings. The argument above does not rely on this check.

|r|s=0|s=1|s=2|
|---|---|---|---|
|1|2 / 1|2 / 3|4 / 1|
|2|4 / 3|8 / 4|20 / 2|
|3|16 / 4|40 / 7|128 / 3|
|4|80 / 7|256 / 11|976 / 5|
|5|512 / 11|1952 / 18|not checked|

```python
from functools import lru_cache
from collections import Counter
def f(P):
 @lru_cache(None)
 def dp(mask,end):
    if not mask:return 1
    return sum(dp(mask^(1<<i),b) for i,p in enumerate(P) if mask>>i&1 for a,b in ([(p,p)] if type(p)==int else [p,p[::-1]]) if end<a)
 return dp((1<<len(P))-1,-1)
def M(n,r):
 if not n:yield ();return
 if len(n)>2*r:
    for p in M(n[1:],r):yield (n[0],)+p
 if r:
    for i in range(1,len(n)):
        for p in M(n[1:i]+n[i+1:],r-1):yield ((n[0],n[i]),)+p
for r in range(1,6):
 for s in range(3):
    if r==5 and s==2:continue
    a=0
    for P in M(list(range(2*r+s)),r):
        y=f(P)
        if y>a:a=y;L=[]
        if y==a:L.append(P)
    print(r,s,a,len(L),L if r<=3 and s<=1 else '',flush=True)
```
