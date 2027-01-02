# Almost-injectivity one signed power short, and the last AP13 collision

The [four-read theorem and finite scan](https://github.com/eliottcassidy2000/each-problem/commit/a7d68417dec880ebe9ddd64c813264cd36453933) stop at two added clocks of height 80 for the collision count. There are exactly two further colliding pairs. More generally **for every fixed finite core of positive integers and every fixed $r\ge2$, the first $2r-1$ signed power sums determine all but finitely many $r$-replacement rows**. There is no growth condition on the added positive integers.

## Why the exceptional set is finite

For the same core $C$ take two rows with hole sets $H,G\subset C$ and added sets $A,B$ disjoint from $C$, all four of size $r$. If the signed power sums agree through degree $2r-1$, Newton's identities on $G\cup A$ and $H\cup B$ give
$$g(X) a(X)-h(X)b(X)=D,$$
where each lower-case polynomial is monic with the indicated set of roots, and $D$ is constant. Unless the rows coincide, $D\ne0$ and the two unions are disjoint. Fix $G,H$. Let $U$ be the polynomial of degree below $r$ inverse to $g$ modulo $h$ over the rationals. Thus $a=h+DU$.

If $U$ is constant then, since $r\ge2$, the sum of the roots of $a$ equals the sum of the roots of $h$. Positivity gives a finite bank. Otherwise write $U=V/q$ with $V$ integral, $q>0$. Since $V,h$ are coprime there are integer polynomials $R,S$ and a nonzero integer $N$ with $RV+Sh=N$. For every added root $x$ of $a$,
$$qN=(qR(x)-DS(x))V(x).$$
Hence $0<|V(x)|\le q|N|$, an effective finite set since $V$ is nonconstant. Each such root fixes $D$ and hence both polynomials. This argument applies to finitely many hole choices and uses no enumeration up to a guessed height. For $r=1$, changing two distinct holes by the same large increment gives infinitely many first-read collisions.

## Two swaps on 1 through 13

Write $g=X^2-uX+v$, $h=X^2-wX+z$, $\alpha=u-w$, $\beta=z-v$. For roots $x<y$ of $a$, the coefficient of $X$ in $ga\bmod h$ must vanish. Here $g\equiv-\alpha X-\beta$ and $a\equiv(w-x-y)X+xy-z$. If $\alpha=0$, then $\beta\ne0$ forces $x+y=w$, impossible since the additions exceed 13. Otherwise put $L=\alpha w+\beta$. The linear coefficient equation becomes
$$
(\alpha x-L)(\alpha y-L)=(\alpha h_1+\beta)(\alpha h_2+\beta)\ne0,\qquad H=\{h_1,h_2\}.
$$
Thus we only need the signed product pairs of a small fixed integer for each unordered disjoint pair of holes. The other additions have sum $x+y+\alpha$ and product $xy+\alpha(x+y-w)+v-z$ by coefficient comparison. Check distinct positive roots above 13 and the three reads literally.

The complete count is **164 double fibers, two triple fibers, 170 unordered pairs**, 165 differing maxima and 170 differing strict-safe masses at $1/14$. The last two pairs are:

| Remove | Add | Remove | Add |
|---|---|---|---|
|6,7|72,84|1,13|78,79|
|6,7|70,87|1,13|73,85|

The maximum $M=\max_t\min_{v\in V}\|tv\|$ over each individual row in these nonsingleton fibers is **at least $2/23$**, sharply. The minimum is attained by deleting 6,9 and adding 18,24 (witness $4/23$); its partner deletes 5,11 and adds 20,23 and has $M=1/8$. Thus every strict test $M>\tau$ with $\tau<2/23$ is determined by the three reads on this entire unbounded family, whereas the first threshold $\tau=2/23$ already splits. This includes strict safety at $1/14$ and $1/13$. It is not a claim that singleton fibers are automatically safe.

To evaluate $M$, at a positive maximum either two opposite slopes bind (so $(v+w)t$ is integral) or a single clock is at its peak and hence all clocks are at a peak. The latter is impossible here because at least one pair of consecutive integers remains. For mass, sweep the danger arc endpoints on the common grid $14\,\mathrm{lcm}(V)$; endpoints have zero measure. No floating-point trigonometry is used.

## Replay (Python 3)

```python
from itertools import combinations
from math import isqrt,lcm
from fractions import Fraction as F
from collections import Counter,defaultdict
C=set(range(1,14))
def sig(h,a):
 return tuple(sum(x**j for x in a)-sum(x**j for x in h) for j in (1,2,3))
def divisors(n):
 for k in range(1,isqrt(abs(n))+1):
  if n%k==0:
   for j in {k,-k,n//k,-(n//k)}:yield j
def rows():
 for G,H in combinations(combinations(sorted(C),2),2):
  if set(G)&set(H):continue
  u,v=sum(G),G[0]*G[1]
  w,z=sum(H),H[0]*H[1]
  a,b=u-w,z-v
  if a==0:continue
  L=a*w+b; R=(a*H[0]+b)*(a*H[1]+b)
  assert R
  for i in divisors(R):
   j=R//i
   if (i+L)%a or (j+L)%a:continue
   x,y=(i+L)//a,(j+L)//a
   if not 13<x<y:continue
   s=x+y+a; p=x*y+a*(x+y-w)+v-z
   D=s*s-4*p
   if D<=0 or isqrt(D)**2!=D:continue
   X,Y=(s-isqrt(D))//2,(s+isqrt(D))//2
   if X<=13:continue
   assert sig(H,(x,y))==sig(G,(X,Y))
   yield (H,(x,y)),(G,(X,Y))
def test(row):
 h,a=row; V=sorted((C-set(h))|set(a))
 den=lcm(*V)*14; events=Counter()
 for v in V:
  t=den//(14*v)
  for j in range(v):
   events[((14*j-1)*t)%den]+=1
   events[((14*j+1)*t)%den]-=1
 cur=len(V);last=total=0
 for x in sorted(events):
  if not cur:total+=x-last
  cur+=events[x];last=x
 # maxima occur at intersections between opposite slopes
 best,l,r=F(0),0,1
 for q in set(v+w for v,w in combinations(V,2)):
  for j in range(1,q//2+1):
   if min(min((j*v)%q,(-j*v)%q) for v in V)*r>l*q:
    l=min(min((j*v)%q,(-j*v)%q) for v in V);r=q
 return F(l,r),F(total,den)
A=list(rows())
B=defaultdict(set)
for R,S in A:B[sig(*R)].update((R,S))
print(len(A),len(set(A)),len(B),Counter(map(len,B.values())))
print(sorted(A,key=lambda a:max(a[0][1]+a[1][1]))[-4:])
print('n80',sum(max(r[1]+s[1])<=80 for r,s in A),flush=True)
vals={r:test(r) for v in B.values() for r in v}
print('small',sorted((v,r) for r,v in vals.items())[:6])
print('all',sum(vals[r][0]!=vals[s][0] for r,s in A),sum(vals[r][1]!=vals[s][1] for r,s in A))
print('least split',sorted((min(vals[r][0],vals[s][0]),r,s,vals[r],vals[s]) for r,s in A if vals[r][0]!=vals[s][0])[:3])
print('boundary',sum((vals[r][0]>F(1,13))!=(vals[s][0]>F(1,13)) for r,s in A))
```
