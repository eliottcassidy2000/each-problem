# The exact shifted occupancy laws at fixed denominator, including variance loss

The [marked gap law](https://github.com/eliottcassidy2000/each-problem/commit/1671261ddd0030e6ba33b0531c98ea078548aa3f) counts empty bins, and the [two-grid bound](https://github.com/eliottcassidy2000/each-problem/commit/b0678a56c703f3d06a34bf813c266900c9a112ac) restricts the support of the law. The extra issue here is that the phase resolution is prescribed: **one cannot insert arbitrarily many distinct points inside a short arc**.

## Exact criterion

Use a circle of circumference $qD$ with $q\ge2$, integer $D\ge1$, and $k$ distinct integer sites. Shift the $q$ consecutive half-open bins of width $D$ uniformly. Write $N=q-C$ for the number of occupied bins. There are $D$ equally weighted shift states: continuous shifts have the same law as the $D$ integer shifts since the status is constant between consecutive walls, with the same one-sided convention at every wall.

Prescribe the **multiset**, not the order, of the $D$ values of $N$, all in $[1,q]$. Let $b$ be the minimum, $m$ the maximum, $T$ their total, and $r=m-b$. If all values are $q$, exactly $q\le k\le qD$ works. In every other case the exact conditions are
$$
 m\le2b,\qquad m\le k\le T-(D-1)\max(1,r).
$$
There is always a realization containing site zero. This also gives integer speeds realizing the prescribed law at the one time $1/(qD)$. It imposes nothing on the course of those speeds over time.

**Necessity.** An occupied bin from a minimizing shift meets at most two bins of any other shift. Also $m\le k$. For cyclic integer gaps $g_i$,
$$T=\sum_i\min(D,g_i)$$
by the gap formula, or counting length-$D$ windows that meet a site. Let $c$ be the number of gaps of length at least $D$. Then $T\ge k+c(D-1)$. Unless the bins are always full, there is at least one such gap. Cut there and at all the others, obtaining $c$ clusters. The clusters cannot share a bin and within a cluster all intermediate bins from its first to last occupied bin are occupied, because consecutive internal distances are below $D$. For a cluster of span $L$ its contribution is $1+\lfloor L/D\rfloor$ or one more depending on the shift. Thus $r\le c$, proving the upper bound on $k$.

**Construction.** If $r>0$, use $r$ clusters. Give them positive integer base counts $c_i$ summing to $b$ (possible since $r\le b$), and let $d_i$ count entries in the desired multiset at least $b+i$, for $1\le i\le r$. All $d_i$ are between 1 and $D-1$. At a multiple $x_i$ of $D$ place a cluster through $y_i=x_i+(c_i-1)D+d_i$. Use the points $x_i,x_i+D,\ldots,x_i+(c_i-1)D,y_i$. Assign this cluster $c_i+1$ consecutive bin widths, and start the next cluster at the next multiple after these slots. The cost is $b+r=m\le q$ slots. The last gap to the origin is at least $D$ as well.

The cluster contributes $c_i+\mathbf1_{0<u\le d_i}$ for shift $u\bmod D$. These nested arcs give exactly the prescribed law. The minimum site count is $m$; adding any subset of unused integer sites inside the cluster spans changes no occupied bin. The maximum is
$$\sum_i(y_i-x_i+1)=(b-r)D+\sum_i d_i+r=T-(D-1)r.$$
For $r=0,b<q$ use one cluster of span $(b-1)D$ with points at each multiple of $D$ and fill at will. For $b=q$ start with all $q$ equally spaced sites and add any others.

## Sharp variance at fixed $q,D,k,T$

Put $\mu=T/D$. A constant admissible law contributes zero. For each possible $b<m$ satisfying the criterion above and $b\le\mu\le m$, divide
$$T-Db=h(m-b)+e,\quad 0\le e<m-b.$$
Retain the pair only if $h\ge1$ and $D-h-\mathbf1_{e>0}\ge1$. The largest variance for this pair is
$$
 (\mu-b)(m-\mu)-\frac{e(m-b-e)}D .
$$
Indeed the maximizing multiset has $h$ maxima, one $b+e$ when $e>0$, and the rest minima. Push any two interior integers apart by one to strictly improve the second moment without changing the total. Feasibility depends only on $T,b,m$ for fixed $q,D,k$, so this move is legal. Maximizing over the retained pairs and any admissible constant gives the exact answer, simultaneously maximal for each convex objective **within each pair**. Variance is unchanged on replacing $N$ by $C$.

For example $q=k=6,D=4,T=17$ allows the multiset $(3,3,5,6)$. The sharp variance is $27/16$, strictly below the continuous endpoint product $35/16$ because of the remainder. With $k=9$ even that support fails: $17-3\cdot3=8$. Now $(4,4,4,5)$ and $(3,4,5,5)$ remain possible, the latter maximizing at $11/16$.

## Exact replay

The code enumerates every nonempty set on all 40 grids with $qD\le18$ and $q\ge2$ (1,887,332 sets). It separately predicts every allowed histogram and constructs it, checking all 1,288 distinct grid/site-count/histogram keys by literal bin counts. Run with assertions enabled.

```python
from itertools import combinations, combinations_with_replacement
def law(q,D,P):
    return tuple(sorted(len({(x-j)//D%q for x in P}) for j in range(D)))
def valid(q,D,k,A):
    b,m=A[0],A[-1]
    if b==m==q:return q<=k<=q*D
    return m<=min(q,k,2*b) and k<=sum(A)-(D-1)*max(1,m-b)
def build(q,D,k,A):
    b,m=A[0],A[-1]
    assert valid(q,D,k,A)
    if b==m==q:
        P=set(range(0,q*D,D))
        return P|set([i for i in range(q*D) if i not in P][:k-q])
    R=max(1,m-b)
    P=set()
    spare=[]
    x=0
    for i in range(R):
        c=b-R+1 if i==0 else 1
        d=sum(a>b+i for a in A)
        y=x+(c-1)*D+d
        P.update(range(x,y,D))
        P.add(y)
        spare.extend(t for t in range(x,y) if t not in P)
        x+=(c+1)*D
    P.update(spare[:k-len(P)])
    return P
sets=keys=grids=0
for q in range(2,19):
    for D in range(1,18//q+1):
        grids+=1
        for k in range(1,q*D+1):
            observed=set()
            for P in combinations(range(q*D),k):
                observed.add(law(q,D,P))
                sets+=1
            predicted=set()
            for A in combinations_with_replacement(range(1,q+1),D):
                if valid(q,D,k,A):
                    predicted.add(A)
                    P=build(q,D,k,A)
                    assert len(P)==k and 0 in P and max(P)<q*D and law(q,D,P)==A
            assert predicted==observed,(q,D,k,predicted^observed)
            keys+=len(predicted)
print(grids,sets,keys)
```
