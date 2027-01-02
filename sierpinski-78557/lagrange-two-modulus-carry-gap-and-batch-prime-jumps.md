# A two-modulus carry gap for the five Sierpiński rows

**What this does.** For fixed odd noncube $k$ and large $n$, no proper nontrivial divisor of $N=1+k2^n$ is $1$ modulo $2^t$ once $t$ reaches $(25/94)n+O_k(1)$. It suffices that **one** prime divisor support a $2$-power order this deep. This gives an exact test by the growth of a root count, even for an entire interval at once, without treating a sieve survivor as a prime. It does not prove that any of the five missing witnesses exists.

For context see [PrimeGrid's project and five multipliers](https://www.primegrid.com/forum_thread.php?id=13913) and [Ramzy, Theorem 2.4, pp. 67–68](https://nntdm.net/papers/nntdm-29/NNTDM-29-1-062-077.pdf). The comparison is with the latter's sufficient threshold $(N-1)^{2/7}$ for the order part. Here $25/94<2/7$; the improvement uses the long run of zeros in $N-1$, with fixed noncube coefficient in base two. This is a comparison of sufficient conditions, not a priority claim or an assertion of faster search. Unlike the [mixed-period screen](https://github.com/eliottcassidy2000/each-problem/commit/b540de7facc50ef29d2bf80f6db8333f39d7f484), it has no bound on a covering family or its periods.

## The gap

Let $k$ be a positive odd integer, not a cube. Choose integral $t$ and write
$$r=4t-n,\quad u=n-3t,\quad R=2^r,\quad U=2^u,\quad B=2^t=RU.$$
Assume
$$u\ge r>0,\qquad R>(2k)^{40},\qquad (2k)^{56}U^6<R^{19}.\tag{1}$$
In particular $U<R^{19/6}$. Then the **only** divisors of $N$ equal to $1$ modulo $B$ are $1$ and $N$.

**Proof.** The complementary divisor would also be $1$ modulo $B$. Suppose
$$N=(1+Ba)(1+Bb),\qquad 1\le a\le b.$$
Since $N-1=kB^3U$, there are integer carries
$$a+b=Bc,\qquad ab+c=kBU,\qquad a^2=c+Bd,\qquad ac=kU+d.$$
Indeed $c=(a+b)/B$ is integral and substitution gives $d=ac-kU$. Since $b\ge Bc/2$, we have $ac<2kU$. In particular $0<c<B$ and $d\ge0$. If $d=0$, then $a^3=kU$, impossible by taking odd parts. Thus $d\ge1$, and
$$a>\sqrt B,\quad c<2k\sqrt{U/R},\quad d<(2k)^2U/(Rc^2). \tag{2}$$

**The square obstruction.** The carry $c$ cannot be a square $s^2$. Otherwise $a>s$ and $B\mid(a-s)(a+s)$. The common divisor of these two factors divides $2s$. Because $B$ is a power of two, one factor is at least $B/(2s)$, whereas $a+s<2a<4kU/s^2<B/(2s)$. This also covers even $s$.

**Two moduli.** Squaring $ac=kU+d$ and using $a^2=c+Bd$ gives a signed integer
$$J=(d^2-c^3)/U=(Rc^2-2k)d-k^2U.$$
Consequently
$$J^2\equiv (Rc^2-2k)^2c^3\pmod U,\qquad J^2\equiv 4k^2c^3\pmod R. \tag{3}$$
The second uses $R\mid U$. The two right sides have different sizes.

First $J\ne0$ by the square obstruction. If $J<0$, then $c^3>U$. Now (2) gives
$$|J|<c^3/U<(2k)^3R^{1/12},\qquad 2kd<(2k)^3R^{1/18}.$$
Thus $|J+2kd|<R$, and this integer is divisible by $R$, so $J=-2kd$. It follows that
$$Rdc^2=k^2U,\qquad kc^3=d^2(k+2Rc^2).$$
The first forces the odd part of $c$ to divide $k$. The second forces $3v_2(c)=2v_2(d)$. Hence $c^3/d^2\le k^3$, contrary to $k+2Rc^2>k^4$.

We have $J\ge1$. Now
$$J< (2k)^4U/(R^2 c^4),\quad J^2<U,\quad c^4<(2k)^4U/R^2,\quad 4k^2c^3<(2k)^5 R^{7/8}<R.$$
For $J^2<U$ use $(2k)^8U<R^4$ from (1). Split at the point where the first right side of (3) could wrap:

* If $R^2c^7\le U$, then $0<(Rc^2-2k)^2c^3<U$. The first congruence is equality. Thus $c^3$ is a rational square, forcing $c$ to be an integer square.
* If $R^2c^7>U$, then
$$J^2 < (2k)^8 U^2/(R^4c^8)< (2k)^8 U^{6/7}/R^{12/7}<R.$$
The second congruence is equality. Again $c$ is a square.

Both contradict the obstruction. This proves the gap. The last inequality is why $19r>6u+56\log_2(2k)$ suffices, and $19r-6u=94t-25n$. The noncube proviso matters: $1+(3\cdot 2^m)^3$ always has divisor $1+3\cdot2^m$.

## Prime detection, individually or in bulk

Write $L$ for the bit length of $k$. Set
$$t_k(n)=1+\left\lfloor\frac{25n+56(L+1)}{94}\right\rfloor.$$
For $k=21181,22699,24737,55459,67607$ and $n\ge12000$, (1) holds. Indeed $L\le17$, $r>6n/94\ge 720$, $u-r=2n-7t>0$ by substitution, and $94t-25n>56(L+1)$. None of the five is a cube. At $n=10^8$ the thresholds are $26595755$ for the first four and $26595756$ for the last; the $2/7$ criterion needs over $28.57$ million bits of 2-primary depth.

*Single term.* A unit of order divisible by $2^t$ modulo $N$ certifies primality. Indeed some prime divisor $p$ must have $2^t\mid p-1$, since lifting from $p$ to $p^a$ contributes only odd powers. The gap forces $p=N$. A concrete sufficient check on a proposed unit $z$ is $z^{2^{t-1}}\equiv-1\bmod N$. Such a $z$ always exists for a prime term. This does not give a cheap way to construct it. Even weaker, any nontrivial common divisor of $z^{2^{t-1}}+1$ and $N$ would suffice, since every prime supporting that relation qualifies.

*Batch without pairwise coprimality.* Put $Z_h(M)=\#\{x\bmod M:x^{2^h}=1\}$ for odd $M$. Let $M$ be the product of any selected distinct terms in these rows with $X\le n\le2X$, $X\ge12000$. For $T=\max_k t_k(2X)<X$ and **every** $h\ge T$,
$$\log_2(Z_h(M)/Z_{h-1}(M))=\#\{\text{selected prime terms with } n\ge h\}.\tag{4}$$
Indeed the left side counts distinct prime divisors $p$ of $M$ with $v_2(p-1)\ge h$: the unit group at each odd prime power is cyclic and contributes $2^{\min(h,v_2(p-1))}$ roots. A qualifying $p$ must equal the term it divides by the gap. Conversely a prime term contributes with precisely its exponent $n$ since $k$ is odd, and different pairs $(k,n)$ give different integers. Repeated small factors in the product do not matter. Thus the second difference of $\log_2 Z$ (with minus sign) gives the exact prime count at a named exponent.

In particular, take a product $M_k$ for each of the five rows. **One strict growth inequality $Z_T(M_k)>Z_{T-1}(M_k)$ per row** would finish the outstanding prime-witness part, with different blocks allowed. Equivalently the image of the $2^{T-1}$ power map on units still shrinks under one more squaring. This is a global arithmetic target, not a positive-density assumption. In contrast at $h=1$ every odd product $M>1$ grows, even if all terms are composite. There is currently no lower bound here proving the high-depth growth, nor a claim that computing these root counts is cheaper than individual Proth tests.

**A two-checkpoint version with no prior sieve.** Compare the [single-carry bound](https://github.com/eliottcassidy2000/each-problem/commit/80a78b936e475498d815f44f849a3285572737c3) and the [five-lane Fermat ladder](https://github.com/eliottcassidy2000/each-problem/commit/2e1746f567d215e81d2e61bf014889acbbe5f5ab). Take $A$ the odd lcm of the five multipliers. Set
$$D_j=\gcd(M,3^{A2^j}-1).$$
For $h\ge T$,
$$ D_h/D_{T-1}=\prod_{\substack{\text{selected prime terms}\\ n\le h}} (1+k2^n). \tag{5}$$
In fact, for a prime power $p^e\mid M$ coming from a prime support $p$ of any composite term, either $p=3$ (never contributes), or at every precision through $e$ its order of 3 has 2-part strictly below $2^T$. Thus the divisibility test stabilizes by $T-1$ regardless of the odd part of the order, even with repetitions. A prime term $P$ cannot also divide a composite term by the gap, and occurs just once. It is $5\bmod 12$: the multiplier is prime to 3 and $P>3$. Hence 3 is a quadratic nonresidue, so the order has exact 2-part $2^n$ and odd part dividing $k$. This proves (5). Unlike a single terminal gcd, the ratio cancels old composite contributions. It can test a block at two endpoints, but the product modulus grows with the block.

The cutoff matters most for *arbitrary* bases: any new contribution after depth $T-1$ in a fixed-base, fixed-odd-exponent ladder certifies a prime term. Base 3 and $A$ guarantee no missed primes by the terminal depth. They do **not** let us stop at $T$; in fact the first prime jump for this choice cannot happen before $X$.

## Exact checks

The control exponent is from [A002253](https://oeis.org/A002253). The script tests an exact-order witness below the $2/7$ cutoff, not an unresolved row. It also checks the arithmetic of (1) on a full period, the cube exception, and root counts with repeated factors. As a control of (5) take $k=5$ at exponents 3311 and 3313 ([A002254](https://oeis.org/A002254)). The old gcd equals 11, so the terminal gcd alone is **not** the desired product. Their quotient gives exactly $5\cdot2^{3313}+1$.

```python
# Python 3. Integer arithmetic throughout.
rows = (21181, 22699, 24737, 55459, 67607)
def cutoff(k,n):
    t = (25*n+56*(k.bit_length()+1))//94 + 1
    r,u = 4*t-n, n-3*t
    assert u >= r > 0 and (1<<r) > (2*k)**40
    assert (1<<(19*r-6*u)) > (2*k)**56
    return t
for n in (12000, 1000000, 100000000):
    print(n, [cutoff(k,n) for k in rows])
for k in rows:
    assert all(a**3 != k for a in range(1,42))
    for n in range(12000,12094):
        assert cutoff(k,n+94) == cutoff(k,n)+25
        cutoff(k,n)

# Positive control, not an open candidate. Force order exactly 2^t.
k,n = 3,2208
t=cutoff(k,n)
P = (k<<n)+1
a=next(a for a in range(2,50) if pow(a,(P-1)//2,P)==P-1)
z=pow(a,k<<(n-t),P)
assert pow(z,1<<(t-1),P)==P-1
assert 7*t < 2*n
print('control',n,t,a)

# A lost hypothesis: when the coefficient is a cube.
assert (1+(3<<1600))*(1-(3<<1600)+(9<<3200)) == (27<<4800)+1
assert cutoff(27,4800) < 1600
# Direct root counts on a tiny example, not using the large-n bound.
M = 13*13*17*25
Z=[sum(pow(x,1<<h,M)==1 for x in range(M)) for h in range(7)]
print('root counts',Z)
assert Z == [1,8,64,128,256,256,256]

# Unsieved batch: the earlier gcd contains at least 11.
from math import gcd
Q, P = (5<<3311)+1, (5<<3313)+1
assert Q%11 == 0 and pow(3,(P-1)//2,P)==P-1
M=Q*P
T=max(cutoff(5,n) for n in (3311,3313))
def D(h):
    return gcd(M,pow(3,5<<h,M)-1)
before=D(T-1)
assert before%11==0 and D(3313)==before*P
print('old contribution',before)
```
