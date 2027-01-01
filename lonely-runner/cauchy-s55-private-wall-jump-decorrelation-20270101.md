# S55: private-wall jump tariff replaces mixed BV for coherent sector clusters

Transfer codex:2026-06-20:S55, both same-session source lanes: [actual session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53268) and [actual private-owner script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_wide_address_repair_codex_s55.py). The source suggests mixed BV to control cross-scale Fourier aliasing; it also records the named private-sector and missed-state profiles. The two can be merged exactly, but the mixed BV premise itself is generally false. This extends the [S54 phase-rail compiler](https://github.com/eliottcassidy2000/each-problem/commit/293a1508ab2fcb4d7e2edc4832ddcc4399edac51) and complements Littlewood's Transfer 2387 coherent multi-clock boundary law.

## Exact theorem

Let B be a finite nonnegative integer core and A a finite set of distinct nonnegative integer offsets. Define H(x,y) as the binary indicator that all six inner sectors modulo 7 are occupied by the core phases bx and far phases y+a x. Write
```
L = integral over the unit torus H(x,y) dx dy,
p(m) = integral H(x,mx) dx,  m>max B.
```
For a in A, j mod 7, define the named private-wall jump J_(a,j)(x) across the line y+a x=j/7. At that line let M be the missing *inner* sector set of all other marks, excluding the a mark. With one-sided wall conventions away from finitely many intersections,
```
J_(a,j)(x) = 1_{M={j}} - 1_{M={j-1 mod 7}}.
```
A singleton containing 0 is never an inner missing set. Then J is a periodic step function, with finitely many jumps dJ(x)=J(x+)-J(x-), including the cyclic jump at 0. Let V_(a,j)=sum_x |dJ_(a,j)(x)|. The following are exact:
```
p(m)-L = sum_(a,j) sum_x dJ_(a,j)(x) B2({(m+a)x-j/7})/[2(m+a)],
|p(m)-L| <= sum_(a,j) V_(a,j)/[16(m+a)].
```
Here B2(t)=t²-t+1/6. The budget is a named variation of a one-dimensional private-wall observable, not mixed BV of H. An explicit crude bound, valid for each j, is
```
V_(a,j) <= 14[sum_(b in B)b + sum_(a' in A,a'!=a)|a'-a|].
```
This proves a quantitative coherent two-cluster decorrelation theorem, no restriction on the height m beyond admissibility. It does not assert the archived multi-unrelated-cluster error aggregation, or that the independent-anchor area equals the global cap plateau in every case.

## Proof
At a generic x, the only y jumps are the named far walls. The mark passes from j-1 to j; the whole coverage indicator changes precisely if the other marks cover all except j, or all except j-1, with opposite signs. This proves the jump formula including the sector-zero convention. Since H is periodic in y, its jumps sum to zero. The one-variable identity with the correct slice-average is
```
H(x,y)-integral_0^1 H(x,z) dz
= -sum_(a,j) J_(a,j)(x) ({y+a x-j/7}-1/2).
```
Both sides have the same jumps, are constant between them, and have mean zero. Along y=m x, the centered fractional part is the x derivative of B2({(m+a)x-j/7})/[2(m+a)]. Integrate by parts on the circle against the step function J. Integer m,a ensure periodic endpoints, yielding the displayed signed sum. Since the cyclic jumps sum to zero, subtract the midpoint of the range of B2 before bounding. The range of B2 is [-1/12,1/6], of width 1/4. After division by 2(m+a), the centered absolute bound is 1/[16(m+a)]. The coarse variation estimate counts at most 7b core events per b and 7|a'-a| relative wall events per a', on one turn; each jump has magnitude at most 2. No independence or unmarked overlap approximation is used.

## Why mixed BV cannot simply be imposed
Take B={0,1,2,3,4,5}, A={1}. In a small interval immediately above x=1/7 the core occupies exactly sectors 0..5. Locally around the rising boundary y+x=6/7, H is exactly the step 1_{y+x>6/7}, away from the next sector line. On a sufficiently small square crossed diagonally by this line, partition into an N by N grid translated generically to avoid vertices on the boundary. Along a positive-length segment there are order N cells with mixed rectangular increment of absolute value 1 (the increments on opposite sides may cancel in the signed sum, not in total variation). Therefore the rectangular mixed variation is unbounded. This is an actual sector-coverage H, not an unrelated toy function. The proposed uniform mixed BV hypothesis cannot hold for all source inputs. The private-wall transfer keeps the line direction, and so bounds exactly the needed sampled diagonal even in the absence of that hypothesis.

## Independent exact replay
280 exact Fraction checks across B=(0,1,2,3,4,5),(0,1,3,5,7),(0,2,4,6),(0,1,2,3,4), all nonempty A subsets of {0,1,2,3} of size at most three, and five heights per pair. Actual wall integration, independent torus area, and named signed jumps agree exactly; all tariff inequalities hold. Largest observed ratio |error|/tariff is 648/3185, attained on B=(0,1,2,3,4,5), A=(0), m=6 with error 27/245 and tariff 13/24 (not a sharp universal claim).

```python
from fractions import Fraction as F
from math import floor
from itertools import combinations
def walls(B,A):
    D={F(0), F(1)}
    for v in list(B)+list(A)+[abs(a-b) for a in A for b in A if a!=b]:
        if v: D.update(F(j,7*v) for j in range(7*v+1))
    return sorted(D)
def sec(z): return floor(7*z)%7
def missing(B,A,x,y): return set(range(1,7)) - ({sec(b*x) for b in B}|{sec(y+a*x) for a in A})
def p0(B,A,m):
    W=walls(tuple(B)+tuple(m+a for a in A),())
    return sum(r-l for l,r in zip(W,W[1:]) if not missing(B,(),(l+r)/2,0))
def area(B,A):
    W=walls(B,A); z=F(0)
    for l,r in zip(W,W[1:]):
        x=(l+r)/2; V={F(0),F(1)}
        V.update((F(j,7)-a*x)%1 for a in A for j in range(7))
        V=sorted(V)
        z+=(r-l)*sum(v-u for u,v in zip(V,V[1:]) if not missing(B,A,x,(u+v)/2))
    return z
def b2(x):
    x=x%1; return x*x-x+F(1,6)
def ledger(B,A,m):
    W=walls(B,A); total=F(0);bound=F(0)
    for a in A:
        C=tuple(b for b in A if b!=a)
        for j in range(7):
            vals=[]
            for l,r in zip(W,W[1:]):
                x=(l+r)/2; M=missing(B,C,x,F(j,7)-a*x)
                vals.append(int(M=={j})-int(M=={(j-1)%7}))
            for i,l in enumerate(W[:-1]):
                d=vals[i]-vals[i-1]
                total+=d*b2((m+a)*l-F(j,7))/(2*(m+a))
                bound+=F(abs(d),16*(m+a))
    return total,bound
cases=0; max_ratio=F(0); maxim=None
for B in [(0,1,2,3,4,5),(0,1,3,5,7),(0,2,4,6),(0,1,2,3,4)]:
    for size in range(1,4):
        for A in combinations(range(4),size):
            L=area(B,A)
            for m in [max(B)+1,max(B)+2,20,37,90]:
                e,b=ledger(B,A,m); actual=p0(tuple(B)+tuple(m+a for a in A),(),m)
                assert actual==L+e,(B,A,m,actual,L,e)
                assert abs(e)<=b
                cases+=1
                if b and abs(e)/b>max_ratio:max_ratio=abs(e)/b;maxim=(B,A,m,e,b)
print(cases,max_ratio,maxim)

```
