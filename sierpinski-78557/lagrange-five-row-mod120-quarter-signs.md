# Two different quarter-power tests on the five Sierpiński rows

There is a sharp difference between bases 2 and 5 even **before** using a deep bound on composite terms. A final $+1$ has lost the sign of its parent. If only the final result is available, that does not tell us whether the penultimate step was $-1$. This note does not report a new prime or claim access to any archived run.

## A two-prime screen is enough

Use the [five fixed multipliers and visible-point parity](https://github.com/eliottcassidy2000/each-problem/blob/bcf46547e58011bb65b3629a63d80d589761abec/sierpinski-78557/lagrange-universal-triangular-series-and-independent-dyadic-sections.md), $N=1+k2^n$, $n\ge20$. For $k=(21181,22699,24737,55459,67607)$, merely avoiding divisibility by 3 and 5 leaves, respectively,
$$n\equiv0,2,3,2,3\pmod4.$$
Check the four classes using the periods 2 and 4. In **every** surviving class $N\equiv17\bmod120$. The eleven-prime wheel refines these to $12,4,9,16,7$ classes per period 360 without changing the congruence.

Write $R_j(a)=a^{k2^j}\bmod N$. If $N$ is prime, quadratic reciprocity gives
$$R_{n-1}(2)=1,\qquad R_{n-1}(5)=-1.$$
The latter follows from $N\equiv2\bmod5$. So no prime here has an earlier $-1$ on the base-5 chain, since the next squaring would lock it at $+1$. On the base-2 chain the last rung is always silent.

## The quarter-power signs

For a prime survivor take its unique positive representation $N=x^2+y^2$ with $x$ odd, $y=4b$. Then $x^2=y^2=1\bmod5$; let $\varepsilon=\pm1$ satisfy $x\equiv\varepsilon y\bmod5$. The exact checks are
$$
 R_{n-2}(2)=(-1)^b,\qquad
 y R_{n-2}(5)\equiv-\varepsilon x\pmod N.
$$
For 2 this is the classical quartic criterion $N=x^2+64z^2$ for the positive sign, since $R_{n-2}(2)^2=1$ and $N\equiv1\bmod8$. See [Mollin, Biquadratic Reciprocity and Theorem 6.8](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/mollin.pdf#page=302).

For 5, choose the sign of $x$ to make $\pi=x+iy$ primary, adjusting $\varepsilon$ too. Quartic reciprocity gives $(5/\pi)_4=(\pi/5)_4$. To read that product at the two Gaussian primes above 5 use $i\mapsto2$ and $i\mapsto-2$ in $\mathbb F_5$. Each local exponent is one. In the first convention the second fourth root of unity must be conjugated, so their product reads
$$
\frac{x+2y}{x-2y}=2\varepsilon\bmod5.
$$
This is the unit $\varepsilon i$. Now reduce modulo $\pi$, where $iy=-x$. Changing the sign of $x$ back does not change $\varepsilon x$.

Conversely either a bare $R_{n-2}(2)=-1$, or the signed base-5 identity with a supplied primitive representation, certifies primality here. In the latter case squaring and using $\gcd(y,N)=1$ gives $R_{n-1}(5)=-1$. In either case every prime divisor has multiplicative group size divisible by at least $2^{n-1}$, since the next squaring gives one and $k$ is odd. But $N<(2^{n-1}+1)^2$. No composite qualifies. The base-5 identity provides a consistency check, not a speedup over ordinary Proth.

## What can be read from a stored calculation?

An authenticated full residue at a previous checkpoint of the *same* base and exponent can simply be squared forward. A final sign, a hash or a low-word checksum is not such a checkpoint. The final $+1$ at base 2 hides both signs even within the same $17\bmod120$ class: $17=1^2+4^2$ gives $-1$ at the quarter power; $257=1^2+16^2$ gives $+1$. These are controls, not prime terms for a missing multiplier.

Equivalently mark the [triangular series](https://github.com/eliottcassidy2000/each-problem/commit/bcf46547e58011bb65b3629a63d80d589761abec) by the parity of $b$. At $s=k2^{n-3}$, **both** the total bit and the odd-$b$ bit equal one iff the base-2 quarter-power test succeeds. The total bit excludes composites by the previous proof, and the marked bit selects the sign. Dropping the total bit is invalid in general: $481=15^2+16^2=9^2+20^2$ gives exactly one odd $b$ but two primitive points (here the ambient residue class is different).

## Exact controls

The script tests all 2,384 primes $1\bmod8$ below 100,000, including the signed formula on the 311 primes $17\bmod120$. Of those, 156 have the base-2 negative quarter sign and 155 have the positive sign. This is not an asymptotic claim.

```python
from math import gcd,isqrt,prod
from collections import Counter
K=(21181,22699,24737,55459,67607)
S=prod((3,5,7,11,13,17,19,31,37,73,331))
for k in K:
    print(k,Counter((k*pow(2,n,5)+1)%5 for n in range(1,361)
                    if gcd((k<<n)+1,S)==1))
# All positive primitive points on each shell
bins=Counter()
false=[]
for N in range(9,100000,8):
    T=[(x,y) for y in range(4,isqrt(N)+1,4)
       if (x:=isqrt(N-y*y))**2+y*y==N and gcd(x,y)==1]
    if not all(N%d for d in range(2,isqrt(N)+1)):
        if len(T)==2 and N%5 in (1,4) and sum(y%8==4 for x,y in T)==1 and sum(x%5==0 for x,y in T)==1:
            false.append((N,T))
        continue
    (x,y),=T
    A=pow(2,(N-1)//4,N)
    C=pow(5,(N-1)//4,N)
    assert A==(N-1 if y%8 else 1)
    assert (C==N-1)==(x%5==0)
    assert (C==1)==(y%5==0)
    assert ((C*C)%N==N-1)==(x*y%5!=0)
    if N%5==2:
        eps = 1 if (x-y)%5==0 else -1
        assert (x-eps*y)%5==0
        assert (y*C+eps*x)%N==0
    bins[A==N-1,'early' if C==N-1 else 'late' if C!=1 else 'other']+=1
print(sum(bins.values()),bins)
print(false[:3])
P=[p for p in range(17,100000,120) if all(p%d for d in range(2,isqrt(p)+1))]
print(len(P),sum(pow(2,(p-1)//4,p)==p-1 for p in P))
for k in K:
    for n in range(3,7):
        if gcd((k<<n)+1,15)==1:print(k,n%4,((k<<n)+1)%120)
```
