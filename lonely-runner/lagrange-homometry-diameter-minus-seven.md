# Homometry with all local decks equal up to diameter minus seven

Extend the [nine-clock homometric collision](https://github.com/eliottcassidy2000/each-problem/commit/b83b7c0b60cc438e87a18073945726c225599e52) by moving its three blocks apart. For $m\ge4$ set
$$
 U=\{0,1,3\},\quad E_m=U+m\{0,5,9\},\quad F_m=U+m\{0,4,9\},\quad D=9m+3.
$$
For any finite nonempty integer pattern $P$, its translation count in $S$ is $\#\{x:x+P\subseteq S\}$. Write $p_0(S)$ for the measure of times in $[0,1)$ when the fractional parts $vt$, $v\in S$, hit all seven half-open sectors $[j/7,(j+1)/7)$.

* The signed difference histograms agree at **every** distance.
* Every translation count of any order and width at most $D-7$ agrees. A triple distinguishes at exactly $D-6$.
* Nevertheless
$$
\left|p_0(F_m)-p_0(E_m)-\frac{461383}{401662800}\right|\le\frac{84}{m}.
$$
Thus $F_m$ wins for all $m\ge73128$, reversing the source's order at $m=1$. The gap stays bounded away from zero in the limit; seeing all patterns in windows covering a proportion tending to one of the diameter is not enough. These are primitive sets including 0 and 1 throughout.

## Why local counts tie

Both are direct sums, and the three block origins in one are the reflection of the other about $9m/2$. The two origin sets have identical differences with multiplicity. Convolving with the differences of $U$ proves the first assertion.

A pattern of width less than $9m-3$ cannot use all three blocks: the last point of the first is 3 and the first point of the last is $9m$. Copies inside one block agree. For exactly two blocks the count for a specified pair depends only on their positive separation (count only copies using both), and these separations are the same. This proves the second assertion through width $D-7$. By inclusion-exclusion the statement extends to exact occupied and empty bits in a translated window of this width with at least one marked occupied site, counting translations on the integer line.

At width $9m-3$ the triple $\{0,5m-3,9m-3\}$ has the unique translate starting at 3 in $E_m$, and none in $F_m$. The extremes must be in the outer blocks since the maximum width using neighboring blocks is $5m+3<9m-3$; their positions are forced. The middle point $5m$ misses the other middle block because $m>3$. These are translation counts, not labeled positions relative to a fixed origin.

## A two-variable limit with an explicit error

For $B$ either set of three unscaled origins, let $f_B(t,s)$ be the full-hit indicator of the nine phases $ut+vs$, $(u,v)\in U\times B$, modulo one. The physical value is $\int f_B(t,mt)\,dt$. Split $t=(j+s)/m$. For fixed $s$ this compares the average over a shifted $m$-grid in $t$ to the circle integral. There are at most $7\sum_{u,v}u=84$ wall events in $t$, so the full-hit set is constant or has at most 42 circular intervals. All jumps are right-continuous, as the slow speeds are nonnegative. Grid discrepancy per interval is at most $1/m$. Integrating over $s$ proves an error at most $42/m$ per set.

The double integrals are respectively
$$
 \iint f_{\{0,5,9\}}=1099943/13097700,\qquad
 \iint f_{\{0,4,9\}}=1865071/21908880 .
$$
To integrate exactly, slice at fixed $t$. Two wall lines $ut+vs=j/7$ and $wt+zs=k/7$ can cross only on the $1/(7|uz-wv|)$ grid if nonparallel. Include $(0,1)$ for the seam, also catching all slow-only switches. Parallel coincident lines may stay tied. Between cuts all vertical interval lengths are affine with constant status, so midpoint integration in $t$ is exact. In the second variable use integer wall positions and test interval midpoints. This preserves the common fast phase rather than treating the nine speeds independently.

## Python replay

The two cut lists including both endpoints have 547 and 561 elements.

```python
from fractions import Fraction as F
from itertools import combinations
from math import lcm
def vol(B):
    rows=[(u,v) for u in [0,1,3] for v in B]
    cuts={F(0),F(1)}
    for (u,v),(w,z) in combinations(rows+[(0,1)],2):
        d=7*abs(u*z-w*v)
        if d:cuts.update(F(i,d) for i in range(1,d))
    L=sorted(cuts)
    prob=F(0)
    for a,b in zip(L,L[1:]):
        t=(a+b)/2
        D=7*t.denominator*lcm(*B[1:])
        T=int(D*t)
        walls={0,D}
        for u,v in rows:
            if v:
                for j in range(7*v):
                    y=j*(D//7)-u*T
                    assert y%v==0
                    walls.add((y//v)%D)
        W=sorted(walls)
        good=sum(k-h for h,k in zip(W,W[1:]) if
            len({7*(2*u*T+v*(h+k))//(2*D)%7 for u,v in rows})==7)
        prob+=(b-a)*F(good,D)
    return len(L),prob
x=vol([0,5,9]); y=vol([0,4,9])
print(x,y,x[1]-y[1])
assert y[1]-x[1]>F(84,73128)
```
