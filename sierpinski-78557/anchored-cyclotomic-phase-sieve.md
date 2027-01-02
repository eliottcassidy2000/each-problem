# Anchored cyclotomic phase sieve for finite Sierpiński covers

The [nine outsider carriers](https://github.com/eliottcassidy2000/each-problem/commit/b777374db273d57e536024d20eaff56f1593c040) force large factors of a covering period. This is a different, named *phase* obstruction: no choice of the other period coordinates can repair a hole in a fixed prime-power coordinate.

## Exact local compiler

Let $k$ be odd, $n_0$ any signed integer, and write $X=k2^{n_0}=a/b$ in lowest positive terms. Suppose a finite covering by odd primes has period $M=q^A M'$, with $q$ prime and $q\nmid M'$. Every congruence class of exponents is covered, including the signed anchor; choose sufficiently large positive representatives.

For each $p$ with $d_p=\operatorname{ord}_p(2)=q^e m$ dividing $M$, write $g_p$ for the $q$-primary component of 2 in its cyclic subgroup. Thus $g_p=2^{m(m^{-1}\bmod q^e)}$ modulo $p$ for $e>0$ and $g_p=1$ for $e=0$. In the fiber $n=n_0+M't$, use the coordinate $u=M't\bmod q^A$, which ranges over the entire q-primary clock. Since $m\mid M'$, the covering criterion is exactly
$$g_p^u=-b/a\pmod p.$$
Primes dividing $ab$ cannot cover. For a given $e$, a candidate guard exists at a phase $u$ only when $-b/a$ has order $q^j$, $j=\max(0,e-v_q(u))$. Consequently it divides the literal homogeneous polynomial $b^{\varphi(q^j)}\Phi_{q^j}(-a/b)$ (up to sign), with $a+b$ for $j=0$. Inversion does not change cyclotomic membership. For odd q and $j>0$ this is the usual positive homogeneous $\Phi_{2q^j}(a,b)$; for q=2 the successive factors are $a+b,a-b,a^2+b^2,a^4+b^4,\ldots$.

For fixed A, the finite bank of all prime divisors of these factors through j=A captures EVERY possible guard meeting the fiber. Filter by $e\le A$, and mark its unique congruence class $u\bmod q^e$ if it solves the displayed equation. Ignoring whether $m\mid M'$ only enlarges the bank; if this optimistic union misses a phase, then $v_q(M)>A$ regardless of the size or support of M'. Retaining $m\mid M'$ gives exact fiber coverage for the full pool of available guards, not an independence assumption. On unit phases the weaker count test is $\sum_{e=1}^A b_e/\varphi(q^e)\ge1$ provided no guard with e=0 covers the whole fiber, where $b_e$ is the eligible count in the j=e cyclotomic factor.

## Two actual signed anchors

* k=21181, n0=-10, (a,b)=(21181,1024). The factors through j=3 are
  - 22205=5*4441;
  - 20157=3*6719;
  - 449683337=17*1097*24113;
  - C=201274248289154897. Exact modular certificate $2^{12579640518072181}=1\pmod C$ with odd exponent, so every prime divisor of C has odd doubling order (no primality assertion is needed).
  The optimistic A=3 ledger is phase 0 mod4 (5,4441), phase 1 mod2 (3), phase 2 mod8 (17,24113). All other small prime factors fail the phase equation. Phase 6 mod8 is missing. Even **A=4** fails there: any newly admitted guard with e=4 at u=6 mod8 would have j=3 and divide C, whose prime divisors all have odd order. Hence every finite covering period is divisible by 32.
* k=24737, n0=-2, (a,b)=(24737,4). Factors through j=3:
  - 24741=3^2*2749;
  - 24733 is prime;
  - 611919185=5*53*2309129;
  - 374445069389650817=17*12601*87721*19926481.
  The A=3 ledger is 0 mod2 (3), 0 mod4 (2749), 2 mod4 (24733), 3 mod4 (5,53), 5 mod8 (17), 7 mod8 (19926481). Phase 1 mod8 is absent. Every finite covering period is divisible by 16.

These are prime-power depth obstructions with named physical holes; the divisibility bounds may already follow from larger banks, but the compiler uses only the small explicit factors and is insensitive to the odd part. It does not rule out arbitrary depth or prove the minimal Sierpiński assertion.

## Replay (Python exact integers, trial-prime checks on small blocks)

```python
from math import prod,isqrt
def v2(n):
    return (n&-n).bit_length()-1
def prime(p):
    return p>=2 and all(p%d for d in range(2,isqrt(p)+1))
def phases(a,b,bank,A):
    seen=set(); ledger=[]
    for p in bank:
        assert prime(p)
        d=(p-1)>>v2(p-1)
        z=pow(2,d,p); e=0
        while z!=1:
            z=z*z%p; e+=1
        if e==0 or e>A: continue
        m=1<<e
        g=pow(2,d*pow(d,-1,m),p)
        w=(-b*pow(a,-1,p))%p
        hits=[u for u in range(1<<A) if pow(g,u,p)==w]
        seen.update(hits)
        if hits: ledger.append((p,e,hits))
    return seen,ledger
a,b=21181,1024
C=a**4+b**4
assert C==201274248289154897
assert pow(2,12579640518072181,C)==1
f0=[5,4441]; f1=[3,6719]; f2=[17,1097,24113]
assert [prod(i) for i in [f0,f1,f2]]==[a+b,a-b,a*a+b*b]
assert phases(a,b,f0+f1+f2,3)[0]==set(range(8))-{6}
a,b=24737,4
f0=[3,3,2749];f1=[24733];f2=[5,53,2309129];f3=[17,12601,87721,19926481]
assert [prod(i) for i in [f0,f1,f2,f3]]==[a+b,a-b,a*a+b*b,a**4+b**4]
assert phases(a,b,set(f0+f1+f2+f3),3)[0]==set(range(8))-{1}
```
