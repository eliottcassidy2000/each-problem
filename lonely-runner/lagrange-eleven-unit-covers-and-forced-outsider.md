# Escaping all eleven primitive covers in the six-core problem

Let thirteen distinct positive integer speeds have exactly six multiples of seven $7a_i$. Write $A=\max_i a_i$, $M=7A$, and let $V$ be the largest outsider. Then
$$
  2V>5A\quad\text{or equivalently}\quad 14V>5M
  \quad\Longrightarrow\quad
  \exists t\quad \min_w \|wt\|>1/14 .
$$
This strengthens the [primitive-wall bound](https://github.com/eliottcassidy2000/each-problem/blob/28d61ced2eb99a7f4f60f77e6b439a4f539d8414/lonely-runner/lagrange-six-multiples-sharp-primitive-wall.md). The 11/72 constant there is sharp for its grid lemma; it is not an obstruction here. This is a computer-assisted sufficient condition, not a sharpness or general LRC claim.

## A necessary condition at any wall

At $t=(u+j)/7$, the six core constraints are independent of the shift $j$ mod seven. At generic $u$ each outsider $w$ blocks precisely $j=-w^{-1}\lfloor wu+1/2\rfloor\bmod7$. On an open interval of strict core clearance, failure forces these seven blocked labels to be a permutation.

At $u=h/(2v)$ with $\gcd(h,2v)=1$ and $7\nmid v$ the changing outsiders are precisely $w=lv$ for odd integers $l$. The changing labels on the two sides have common center $-h/(2v)$ in the field modulo 7, with offsets $\pm(2w)^{-1}$ respectively. Success on at least one side follows unless the changing multipliers $l\bmod7$ are distinct and invariant under negation: otherwise both lists cannot be permutations with the unchanged entries fixed. A core-clear wall gives an open neighborhood by strictness.

Take $D=2V$. A primitive wall with $v=V$ has only one changing outsider, so only a complete cover of the units modulo $D$ by the six core constraints could prevent this step.

## Exhausting the covers

Write $a_i/D=b_i/f_i$ reduced, $s=\operatorname{lcm}(f_i)$ and $t_0=D/s$. Then $b_i/f_i<1/5$ and $7\nmid s$. Projection from units modulo $D$ onto those modulo $s$ is surjective. The exact search below finds **eleven** unordered six-fraction covers, no shorter ones in this range.

This reuses the [conditional mass and finite reduction proof](https://github.com/eliottcassidy2000/each-problem/commit/28d61ced2eb99a7f4f60f77e6b439a4f539d8414), with two changes: widen the numerator range to $5b<f$ and enumerate *all* disjoint completions at the equality nodes rather than stopping with the first. For clarity, with $r$ slots left, some remaining blocker has conditional mass at least $1/r$. For each trial denominator $f$, put $g=\gcd(f,s')$ with $s'$ the lcm of those picked so far. Sieve the two intervals $0<|j|\le f/14$ restricted to $j$ in one specified unit class mod $g$. The discrepancy from mean is at most $2\cdot2^{\omega(f)-\omega(g)}$, by inclusion-exclusion on primes not dividing $g$. Hence such a pivot must satisfy
$$
 P(f)\le\frac{14r}{7-r}P(g),\qquad P(z)=\varphi(z)/2^{\omega(z)}.
$$
All caps are asserted at run time against 400 (root 84). Only the prime 2 can contribute a price below one, so no needed prime exceeds 1601. In the root tie case all six unconditional masses must be exactly $1/6$ and one must cover 1. Else choose a maximum unconditional mass first. At deeper levels strictly larger than $1/r$ suffices to branch; if no remaining blocker exceeds it, the $r$ remaining masks must be pairwise disjoint on the surviving units and attain equality. The joint test is the generalized CRT for three specified classes, allowing the two relative signs. Every reported cover is then checked directly on *all* units. Assertions finding no early completion with slots to spare are important here.

## Two smaller denominators, then a forced outsider

For ten of the eleven lists, some $m\in\{3,5\}$ divides $s$ and a unit $h_0\bmod s/m$ satisfies $\|h_0 m b_i/f_i\|>1/14$ for every $i$. Lift $h_0$ to a unit $h$ modulo $D/m$ by CRT. At this wall $v=V/m$; the changing multipliers are a subset of $\{1,3,5\}$ containing $m$. None has its negative present. This settles those ten lists regardless of the other six outsiders.

The unique leftover is
$$
 D=72t_0,\qquad V=36t_0,\qquad (a_i)=t_0(1,3,4,5,7,11).
$$
Use $u=1/(8t_0)$. All core distances are at least $1/8$. The possible changing multipliers of $4t_0$ are $1,3,5,9$ (7 is forbidden), with 9 present. Its only possible opposite mod seven is 5. So the only way to miss this wall forces the actual speed $20t_0$ to be present.

Now take $v=20t_0$, lifting $3\bmod40$ to a unit $h\bmod40t_0$. At $u=h/(40t_0)$ the six core distances in fortieths are $3,9,12,15,19,7$. Only $20t_0$ changes, because $3v>V$. This proves strict success. The new step uses the outsider forced by failure, not a further grid on the maximum outsider alone.

## Exact replay

Python 3 with assertions enabled. Each output row after the census lists the common denominator and the six numerators. The secondary row is the single case needing another outsider.

```
6754 125580
secondary ((18, 1), (24, 1), (72, 1), (72, 5), (72, 7), (72, 11))
Counter({3: 436, 4: 388, 2: 182, 5: 126, 1: 115}) 11
60 [3, 4, 7, 8, 9, 11]
90 [2, 6, 11, 12, 14, 16]
60 [2, 3, 7, 8, 9, 11]
90 [2, 3, 11, 12, 14, 16]
144 [6, 8, 14, 15, 22, 27]
72 [3, 4, 7, 10, 11, 14]
72 [3, 4, 10, 11, 13, 14]
72 [1, 3, 4, 7, 10, 11]
72 [3, 4, 5, 7, 11, 14]
72 [3, 4, 5, 11, 13, 14]
72 [1, 3, 4, 5, 7, 11]
```

```python
from math import gcd, isqrt
from functools import lru_cache
from fractions import Fraction
P=[p for p in range(2,1602) if all(p%j for j in range(2,isqrt(p)+1))]
orders={}; phi={};omega={}
def walk(i,d,F0,w):
    phi[d]=F0;omega[d]=w
    if d>1:
        num=2*sum(gcd(j,d)==1 for j in range(1,d//14+1))
        orders[d]=Fraction(num,F0)
    for l in range(i,len(P)):
        p=P[l]
        if F0*(p-1)>400*2**(w+1):break
        D=d*p; F=F0*(p-1)
        while F<=400*2**(w+1):
            walk(l+1,D,F,w+1)
            D*=p; F*=p
walk(0,1,1,0)
print(len(orders),max(orders))

@lru_cache(None)
def bad(d):
    return [h for h in range(1,d//14+1) if gcd(h,d)==1]
from collections import Counter
from math import lcm
def price(x):return Fraction(phi[x],2**omega[x])
U,W=1,5
@lru_cache(None)
def pool(s,r,ub):
    return [f for f in (ties if ub==Fraction(1,6) else orders)
        if f%7 and f>14 and orders[f]<=ub
        and (7-r)*price(f)<=14*r*price(gcd(f,s))
        and (gcd(s,f)>2 or r*orders[f]>=1)]
def nextmasks(s,H,r,ub):
    C=[]
    Xs={}
    for f in pool(s,r,ub):
        if orders[f]<Fraction(len(H),r*phi[s]):continue
        g=gcd(f,s)
        if g not in Xs:Xs[g]=Counter(h%g for h in H)
        X=Xs[g]
        for a in range(1,(f*U-1)//W+1):
            if gcd(a,f)>1:continue
            inv=pow(a,-1,g)
            w=sum(X[sgn*h*inv%g] for h in bad(f) for sgn in [-1,1])
            u=Fraction(w*phi[g],len(H)*phi[f])
            if r*u>=1:C.append((f,a,u))
    return C

complete=set()
def check(A):
    key=tuple(sorted(A))
    if key in complete:return
    complete.add(key)
    s=lcm(*(d for d,a in A))
    for m in (3,5):
        if s%m: continue
        for h in range(1,s//m):
            if gcd(h,s//m)==1 and all(14*min(m*a*h%d,-m*a*h%d)>d for d,a in A): return
    assert s==72
    assert sorted(72*a//d for d,a in A)==[1,3,4,5,7,11]
    print("secondary", key)
def run(A):
    s=lcm(*(d for d,a in A))
    H=[h for h in range(s) if gcd(h,s)==1 and all(14*min(a*h%d,-a*h%d)>d for d,a in A)]
    r=6-len(A)
    assert H and r>0,A
    assert s in phi
    B=Fraction(14*r,7-r)*max(price(d) for d in range(1,s+1) if s%d==0)
    if orders[A[0][0]]==Fraction(1,6): B=84
    assert B<=400,(A,B)
    nodes[len(A)]+=1
    C=nextmasks(s,H,r,orders[A[0][0]])
    eq=[(f,b) for f,b,m in C if r*m==1]
    def joint(z,z2):
        d,a=z;e,b=z2
        p=gcd(s,d); q=gcd(s,e); t=gcd(d,e)
        Y={((i*pow(a,-1,d))%p,(i*pow(a,-1,d))%t) for i in bad(d)}
        Z={((j*pow(b,-1,e))%q,(j*pow(b,-1,e))%t) for j in bad(e)}
        C={(h%p,h%q) for h in H}
        return any((u,sg*v%q) in C and j==sg*k%t for u,j in Y for v,k in Z for sg in [1,-1])
    def test(E,n,chosen=()):
        if len(E)<n:return
        if not n:
            check(A+list(chosen))
            return
        z=E[0]
        test([x for x in E[1:] if not joint(x,z)],n-1,chosen+(z,))
        test(E[1:],n,chosen)
    test(eq,r)
    for f,b,m in C:
        if r*m>1:run(A+[(f,b)])
nodes=Counter()
ties=[f for f in orders if orders[f]==Fraction(1,6)]
for d in orders:
    if d%7!=0 and 6*orders[d]>=1:
        for a in range(1,(d*U-1)//W+1):
            if gcd(a,d)==1 and (6*orders[d]>1 or a*14<=d):run([(d,a)])
print(nodes,len(complete))
assert len(complete)==11
for key in sorted(complete):
    z=lcm(*(d for d,a in key))
    assert all(any(14*min(a*h%d,-a*h%d)<=d for d,a in key)
               for h in range(z) if gcd(h,z)==1)
    print(z,sorted(z*a//d for d,a in key))

```
