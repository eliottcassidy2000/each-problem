# A common triangular series for the five rays, and independence of its surviving binary sections

The [five remaining rows](https://val2.primegrid.com/forum_thread.php?id=1647) are the ones used in [the eleven-prime wheel](lagrange-five-row-diameter-and-unique-guard-transversal.md). This note gives an exact alternative prime-witness target **and proves a limitation on solving it by linear recurrences**. It does not produce any of the five primes.

## One form, independent of the row

In $\mathbb F_2[[q]]$ define the series of visible lattice points
$$
V(q)=\sum_{a\ge0,\ b>0,\ (2a+1,b)=1} q^{a(a+1)/2+2b^2}.
$$
Write $v(s)=[q^s]V$. For every odd $k>0$ and $n\ge3$ the bit $v(k2^{n-3})$ is one **exactly when** $1+k2^n$ is a power of a single prime $p\equiv1\bmod4$.

Indeed for $N=8s+1>1$ we are counting positive primitive representations $N=(2a+1)^2+(4b)^2$ with the odd leg first. In any two-square representation the even leg must be divisible by four. No primitive representation has an axis leg zero, or a rational prime $3\bmod4$ dividing the norm (reduce modulo that prime). When all prime divisors split in the Gaussian integers, primitivity forces each prime power wholly to one of the conjugate factors. There are $4\cdot2^{\omega(N)}$ choices including units. Dividing by eight for signs and order leaves $2^{\omega(N)-1}$. This proves the bit formula, including prime powers.

If $N<(2^{n-1}-1)^2$, proper prime powers are impossible. For odd exponent $e\ge3$, $p^e-1$ has the same 2-part as $p-1$, so $p\ge2^n+1$. For even $e$, write $N=u^2$; one of $u\pm1$ has 2-valuation one so the other is divisible by $2^{n-1}$. Both cases contradict the bound. For the five rows $n\ge20$ suffices, since $k\le67607<2^{n-3}$. Below 20 direct tests find no primes.

Thus with $C_0(\sum a_jq^j)=\sum a_{2j}q^j$, the five outstanding tasks are to show that **each** of five fixed coefficients $[q^k]$ is hit somewhere in the orbit $C_0^r V,\ r\ge17$. All use the very same series, instead of discriminants changing with the row. The primitive condition matters: $8\cdot19+1=153=3^2\cdot17$ has the unique positive odd-first representation $(3,12)$ but the visible count vanishes.

There is also a formal-series implementation with no prime list. Let $B$ be the same sum without coprimality, and $D_d f=q^{(d^2-1)/8}f(q^{d^2})$ for odd $d$. Splitting by the actual gcd gives $B=(I+U)V$, $U=\sum_{d\ge3\text{ odd}}D_d$. Since $D_dD_e=D_{de}$, in characteristic two
$$
V=\prod_{j\ge0}\left(I+\sum_{d\ge3\text{ odd}}D_{d^{2^j}}\right) B.
$$
The product telescopes after multiplication by $I+U$, with error $U^{2^J}$ after $J$ factors, supported at degrees at least $(3^{2^{J+1}}-1)/8$. This is an exact truncation rule, **not** a claim of fast extraction at giant indices.

## Independent columns, even after any fixed local screen

Fix any odd residue $k_0$ modulo an even positive $M$. Restrict the coefficient observer to positive $k\equiv k_0\bmod M$. Take any distinct finite set $I$ of $n\ge3$ with
$$\gcd(1+2^n k_0,M)=1.$$
Then the columns $k\mapsto v(k2^{n-3})$, $n\in I$, contain an identity minor. In fact **each unit row occurs infinitely often**, and the prime/composite indicator has the same values on those rows.

To select $i\in I$, choose for each $j\ne i$ a distinct odd prime $p_j$ not dividing $M(2^{|j-i|}-1)$. Impose $1+2^j k\equiv p_j\bmod p_j^2$. The moduli are coprime to each other and to $M$. These prescriptions force valuation exactly one on the off-target terms and leave $1+2^i k$ a unit at every $p_j$. CRT therefore makes the target a reduced progression modulo $2^i M\prod p_j^2$. Dirichlet gives arbitrarily large prime targets. Every off-target then has at least two distinct prime divisors. This is why merely forcing an off-target composite would not be enough for the theta claim.

For a quantitative version let $H=\max I$ and $B_0=\lceil\log_2(2M)\rceil$. At a selection step at most $B_0+2H+1$ primes are unavailable by the product bound and earlier choices. The prime number theorem therefore permits $p_j\ll(H+B_0)\log(2H+2B_0)$. One can include a sufficiently high power of two in $M$ prescribing a representative $k$ above every $p_j$: in the congruence $k=k_0+Mt$ with $0<k_0\le M$, prescribe $t\equiv2^b\bmod 2^{b+1}$ with $2^b>\max(\{p_j\}\cup\{2\})$. The resulting progression still has odd target. [Linnik's theorem](https://arxiv.org/abs/0906.2749) thus supplies each identity row with
$$\log(2k)\ll B_0+H\log(2H+2B_0).$$

For the eleven-prime wheel $S$, take $M=2^b\prod_{p\in S}p$ with **any** $b\ge1$. In one full period, using $n=361,\ldots,720$ to avoid small instances, the five residue cylinders individually have **12, 4, 9, 16, 7** independent columns respectively. Any $t$ consecutive full periods starting there multiply these lower bounds by $t$. Thus a constant-dimensional linear transfer valid on every multiplier agreeing with a candidate on the whole wheel and arbitrarily many fixed low bits is impossible. This excludes a shared finite linear recurrence there, not a recurrence for the five exact coefficient streams in isolation. The constructed multipliers are lifts, not the original numbers; confusing those quantifiers would give a false proof.

## Small reproducible checks

The following gives the counts above; 354 small indices meet the explicit size condition, and at 21 of them dropping primitivity changes parity. It also tests the first 40 indicated small ray cells. These tests do not enter the independence proof.

```python
from math import gcd, isqrt
K = [21181,22699,24737,55459,67607]
S = [3,5,7,11,13,17,19,31,37,73,331]
from math import prod
M=prod(S)
for k in K:
    A=[i for i in range(1,361) if gcd((k<<i)+1,M)==1]
    print(k,len(A),A[:8])
    assert all(pow(2,360,p)==1 for p in S)
def visible(m,primitive):
    s=0
    for b in range(1,isqrt(m//2)+1):
        z=8*(m-2*b*b)+1
        x=isqrt(z)
        if x*x==z and (not primitive or gcd(x,b)==1): s^=1
    return s
def prime(n):
    return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
good=bad=0
for m in range(1,30001):
    N=8*m+1
    a=visible(m,True); b=visible(m,False)
    t=((N-1)&-(N-1))//2
    if N>=(t-1)**2:continue
    assert a==prime(N),(m,N)
    good+=1; bad+=b!=a
print(good,bad)
for k in K:
    assert not any(prime((k<<i)+1) for i in range(1,20))
    for i in range(3,11):
        assert prime(1+(k<<i))==visible(k<<(i-3),True)
print("40 small ray controls")
```
