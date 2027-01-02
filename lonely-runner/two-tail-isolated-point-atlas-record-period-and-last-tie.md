# Two-tail isolated safe points: a compressed atlas, sharp last tie and least record period

For a nonempty finite core $A$ of positive speeds and integer $N\ge3$, call a time on the circle weak-safe if every distance $\|st\|$ is at least $1/N$. Count **distinct isolated weak-safe times**, whether or not other components have positive length. This extends [the one-tail rule](https://github.com/eliottcassidy2000/each-problem/commit/141346db891f2be2620880834efb9b4d68ebefc8) using the [opposed-contact criterion](https://github.com/eliottcassidy2000/each-problem/commit/e55e40eb38f94aed8389392b9bd35ca92352bbb2). It is distinct from the [two-tail unsafe width](https://github.com/eliottcassidy2000/each-problem/commit/2437ca50b36acb80990091bfb58baecd6ac0f142).

**Finite-computation theorem.** Take $N=14$. Delete any two of the integers 1 through 13, then add $13<u<v\le X$. Write $R(X)$ for the largest isolated count. For **every integer $X\ge11772$**, every maximizer deletes exactly **1 and 7** and uses
$$ (u,v)=(5g,9g),\qquad 3\le g\le \lfloor X/9\rfloor.$$
The cutoff is sharp. At 11771 both holes $(1,7)$ with $g=1304,\ldots,1307$ and holes $(7,11)$ with $g=1301$ give the maximum 410. At 11772 the maximum becomes 412. The maximizing $g$ need not be unique.

Moreover $R(X+6486480)=R(X)+223892$ for all $X\ge11772$, with **least eventual additive period** 6486480. The limiting slope is $55973/1621620$. This concerns isolated points, not the least possible maximum clearance.

## 1. The exact disjoint compiler

At a physical time encode an unsafe test by $-1$, and otherwise use two bits for contacts with fractional parts $1/N$ and $1-1/N$. A point is isolated exactly at mask 3: the first bit rules out the left neighborhood, the second the right. Compute once the list $W$ of weak-safe core wall **times**, retaining their masks, and the open strict components $B$. There are no hidden contacts inside a strict component. A weak-safe point not in these components lies in $W$.

First count the times in $W$ where both new clocks are weak-safe and the bitwise union of the three masks is 3. Each old time is tested once, regardless of how many speeds bind there. Distinct times with identical congruences remain distinct. This part depends only on the new speeds modulo the common denominator of $W$.

For the remaining points write $u=ga,v=gb$ with coprime $a,b$. An opposed pair in the interior exists on the full circle only if $N\mid a+b$, by multiplying the two phase equations by $b,a$. Conversely this implies $a,b$ are units modulo $N$. For the orientation $ut=1/N, vt=-1/N$ modulo one, all solutions satisfy
$$gt=c/N\bmod1,\qquad c=a^{-1}\bmod N.$$
Indeed this solves both equations, and the homogeneous kernel for $gt$ is trivial by coprimality. The other orientation is its disjoint reflection. Thus add zero if $N\nmid a+b$ and otherwise add
$$2\sum_{(l,r)\in B}\left(\lceil gr-c/N\rceil-1-\lfloor gl-c/N\rfloor\right).$$
The integer labels in the open range recover the actual points $(j+c/N)/g$, plus their reflections. No enumeration of $g$ teeth or its divisors is needed. A congruence at a wall is never also counted in an open interval.

With $\mu$ the total strict length and $m=|B|$, the isolated count $I$ on the resonant branch satisfies
$$2\mu g-2m\le I\le 2\mu g+2m+|W|.$$
Off resonance $I\le|W|$. If $L$ clears the old wall denominators then $I(g+L)=I(g)+2\mu L$ along every fixed resonant primitive pair. In particular, the two-tail count need not be periodic even though its **boundary part** is.

## 2. Sharp all-height optimization

At $N=14$ the smallest resonant larger primitive speed is $b=9$, necessarily $(a,b)=(5,9)$. All other possibilities have $b\ge11$: the primitive sum is a positive multiple of 14, both entries odd. The exact 78 charts give
* largest strict length $\mu_*=55973/360360$ at holes $(1,7)$, with $m_*=8, |W_*|=20, L=720720$;
* second $\mu_2=251/1638$ at $(7,11)$;
* maximum $|W|+2m=82$.

The record candidate at $g=\lfloor X/9\rfloor$ gives at least $2\mu_*(X/9-1)-16$. At $X=11771$ this already exceeds each chart's $2\mu X/11+2m+|W|$, and the slope comparison preserves that. At $X=300000$ the same lower bound beats even $2\mu_2 X/9+82$. Thus only 77 rival charts at $(5,9)$ up to this cutoff need comparison, using running maxima on the winning chart. The replay checks them and the last tie.

## 3. Least period

On the winning chart put $s_g=I(5g,9g)$, $p_h=\max_{3\le g\le h}s_g$. The shift of $s$ by $L$ is $K=2\mu_*L=223892$. Thus
$$p_{h+L}=\max(p_{L+2},p_h+K)=p_h+K\quad(h\ge1308),$$
since $p_{L+2}\le K+4\mu_*+36$ and $p_{1308}=412$. Over a full eventual period the first differences of $p$ take values $0,2,4,6$ with frequencies $622235,85490,12529,466$. No shift $L/\ell$ for a prime $\ell\mid L$ preserves the cyclic word; this excludes every proper divisor period. A least eventual period divides any period by the Euclidean algorithm on shifts. Nonzero record changes in $X$ occur only on multiples of nine and recur infinitely often, so their period must be a multiple of nine. It is therefore exactly $9L$.

## 4. Typical versus extremal

For any fixed core at $N=14$, choose distinct tails uniformly with $13<u<v\le X$. Then
$$E I=\frac{\mu}{2\pi^2}\log X+O_A(1).$$
For primitive ordered positive pairs in $[1,Y]^2$ with sum divisible by 14 the density is
$$\lambda=\frac{6}{14^2}\prod_{p\nmid14}(1-p^{-2})=\frac{1}{24\zeta(2)}.$$
Indeed the six unit residues determine the opposite residue, then apply Möbius inversion only on integers coprime to 14. Each residue-pair lattice contributes $(Y/(14d))^2+O(Y/d+1)$ at divisor $d$, giving total error $O(Y\log(2Y))$. Restriction to $a<b$ halves the count. Multiply by $g$ and sum at $Y=X/g$: the main term is $\lambda X^2(\log X+O(1))/2$ and the errors sum to $O(X^2)$. Excluding a bounded lower range of $u$ changes only lower-order terms since $g\le u$. Divide by the pair count and use §1. In the iterated limit $X\to\infty$ then $t\to\infty$, $t\Pr(I>t)\to2\mu\lambda$ by the same primitive count at each fixed $g$, dominated by $O(g^{-2})$, and the bounded error in §1. For the inner probability limit, fixed-$g$ wall tests use finitely many residues, so their densities exist by the same inversion. A linear record and a logarithmic average coexist.

## Exact replay

Python 3 and NumPy, assertions enabled. The scalar check independently assembles all physical walls on 15 pairs per core (1,170 comparisons). The vector table is used only on primitive resonant rays. Its signed integer products are below $14(2L+1)182\cdot 13$ in the executed ranges. Negative numerators use floor division.

```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations
def mark(t,A):
    z=0
    for v in A:
        x=(v*t.numerator) % t.denominator
        y=14*min(x,t.denominator-x)
        if y<t.denominator:return -1
        if y==t.denominator:z|=1 if 2*x<t.denominator else 2
    return z
def atlas(A):
    pts=sorted({F(14*j+d,14*v)%1 for v in A for j in range(v) for d in (-1,1)})
    walls=[(t,mark(t,A)) for t in pts if mark(t,A)>0]
    B=[(l,r) for l,r in zip(pts,pts[1:]) if mark((l+r)/2,A)==0]
    return walls,B
def ceil(x):return -(-x.numerator//x.denominator)
def calc(chart,u,v):
    walls,B=chart
    n=sum((z|mark(t,(u,v)))==3 for t,z in walls)
    g=gcd(u,v)
    if (u+v)%(14*g):return n
    h=F(pow(u//g,-1,14),14)
    return n+2*sum(ceil(g*r-h)-1-int((g*l-h)//1) for l,r in B)
def literal(A,u,v):
    P=A+[u,v]
    return sum(mark(t,P)==3 for t in
      {F(14*j+d,14*w)%1 for w in P for j in range(w) for d in (-1,1)})
T=[]
for i,j in combinations(range(1,14),2):
    A=[a for a in range(1,14) if a not in (i,j)]
    c=atlas(A)
    W,B=c
    mu=sum((r-l for l,r in B),F(0))
    L=lcm(*(t.denominator for t,m in W))
    for u,v in [(14,17),(15,27),(19,23),(20,36),(29,41),(45,81),(65,117),(80,144),(119,175),(168,224),(171,213),(21,35),(55,99),(31,37),(17,39)]:
        assert calc(c,u,v)==literal(A,u,v),(A,u,v)
    T.append((mu,(i,j),len(W),len(B),L,c))
T.sort(reverse=True)
import numpy as np
def table(c,a,b,n):
 W,B=c; g=np.arange(n+1,dtype=np.int64)
 score=0*g
 for t,z in W:
    m=t.denominator
    l=g*a*t.numerator%m
    r=g*b*t.numerator%m
    pos=(l*14==m)|(r*14==m)|bool(z&1)
    neg=(l*14==13*m)|(r*14==13*m)|bool(z&2)
    score+=(pos&neg&(np.minimum(l,m-l)*14>=m)&(np.minimum(r,m-r)*14>=m))
 h=pow(a,-1,14)
 for l,r in B:
    f=lambda t,a:(14*g*t.numerator-h*t.denominator-a)//(14*t.denominator)
    score+=2*(f(r,1)-f(l,0))
 score[:13//a+1]=-1
 return score
mu,H,w,m,L,c=T[0]
s=table(c,5,9,2*L+1)
p=np.maximum.accumulate(s)
k=2*mu*L
print('shift',k)
assert all(s[L+3:]==s[3:-L]+int(k))
d=np.diff(p[L:2*L+1])
assert d.sum()==k
print([(i,np.count_nonzero(d!=np.roll(d,L//i))) for i in (2,3,5,7,11,13)])
assert all(s[g]==calc(c,5*g,9*g) for g in range(3,100))
assert (mu,H,L,k)==(F(55973,360360),(1,7),720720,223892)
assert T[1][0:2]==(F(251,1638),(7,11))
assert max(x[2]+2*x[3] for x in T)==82
assert (2*mu/9-2*T[1][0]/9)*300000>82+16+2*mu
assert all((2*mu/9-2*M/11)*11771>y+2*j+16+2*mu
           for M,h,y,j,l,chart in T)
assert all(np.any(d!=np.roll(d,L//i)) for i in (2,3,5,7,11,13))
assert int(p[1307])==410 and int(p[1308])==412
assert np.all(s[1304:1308]==410)
assert calc(T[1][-1],5*1301,9*1301)==410
n=300000//9
for M,h,y,j,l,chart in T[1:]:
    t=table(chart,5,9,n)
    assert t.max()>=0 and max(t[:1308])<=410
    assert np.all(t[1308:]<p[1308:n+1])
print({i:int(np.sum(d==i)) for i in map(int,set(d))})

```
