# Transfer 1096 — S32 square-sum arrival-degree counts: three exact tariffs and a nonconvergent slope

Pinned source: [Session32 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session32_square_monster_20261023/SYNTHESIS.md), [Pell clocks and level polynomials](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session32_square_monster_20261023/PELL_ARRIVAL_CLOCKS.md), and independent [Pell audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session32_square_monster_20261023/graph-audit/PELL_RESET_ADDENDUM.md). The source explicitly asks for the asymptotics of the counts D_j(1), rather than fitting 12j. This closes that particular target. No Hamiltonian threshold or Chan–Pak count-realizing claim.

Let d(n)=floor(sqrt(2n−1))−floor(sqrt(n)), n≥1, and D_j=number of n with d(n)=j. D_0=3. For each j≥1 define z=floor(sqrt(2)j), e=z mod 2, V=2j²−z². Then the entire infinite level count has the exact three-term formula

    D_j = max(10j+z+e, 12j−1+(e−V)/2, 12j−z+(V+e)/2).

In particular only one integer square root is required. Both half-integers are actually integers because V≡e mod 2.

## Proof

Put alpha=1+sqrt(2), m=j+z=floor(alpha j), s=m+j, theta=alpha j−m in (0,1). The source's exact interval at r=floor(sqrt(n)) is

    L=max(r², floor((r+j)^2/2)+1),
    U=min((r+1)²−1, floor((r+j+1)^2/2)).

A nonempty interval implies r>alpha j−(2+sqrt(2)) from (r+j)²<2(r+1)², and r≤alpha(j+1) from 2r²≤(r+j+1)². Therefore r=m+k for k in −3,...,3. For j≥2 these are positive.

For k≤−1, r+1≤m<alpha j, so floor((r+j+1)²/2)≥(r+1)² and L=floor((r+j)²/2)+1; the contribution is the nonnegative part of
    l(k)=(m+k+1)²−floor((s+k)²/2)−1.
For k≥1, r>alpha j and (r+j)²<2r², so L=r², U=floor((r+j+1)²/2); the contribution is the nonnegative part of
    u(k)=floor((s+k+1)²/2)−(m+k)²+1.
At k=0 the contribution is floor((s+1)²/2)−floor(s²/2)=s+e.
For k=−1,−2, r>alpha j−(2+sqrt(2)), thus l(k)≥0; for k=1,2, r<alpha(j+1), thus u(k)≥1. Expand the four floors using parity e=s mod2. The five central bands total 9j+m+e=10j+z+e. The two optional bands are

    l(−3)=2j−z−1−(V+e)/2,
    u(3)=2j−2z+(V−e)/2.

Their sum is 4j−3z−1−e≤1 because z≥floor(4j/3). As integers they cannot both be positive. Adding their positive parts to the five-band total therefore gives precisely the displayed maximum. The direct interval computation for j=1 gives 12, also the maximum formula.

## Exact phase law with error strictly less than one

Set u=sqrt(2)−1, theta={sqrt(2)j}, and

    F(theta)=12−sqrt(2)min(u,theta,1−theta).

The three leading real terms divided by j are respectively 10+sqrt(2),12−sqrt(2)theta,12−sqrt(2)(1−theta); F is their maximum. Since V=2sqrt(2)j theta−theta², the exact integer branches minus their leading real terms before dividing by j are respectively

    e−theta,
    e/2+theta²/2−1,
    e/2+theta−theta²/2.

Each has absolute value strictly less than one for 0<theta<1. The maximum is 1-Lipschitz in the sup norm, proving

    |D_j−j F({sqrt(2)j})|<1.

Hence D_j/j has no ordinary limit. By irrational rotation equidistribution its liminf is 10+sqrt(2) and limsup is 12. The limiting empirical distribution has an atom of mass 3−2sqrt(2) at 10+sqrt(2), and constant density sqrt(2) on (10+sqrt(2),12). Its mean is 6+4sqrt(2). Numerically fitting a constant slope misses a genuine physical phase.

There is even a bounded centered sum for F alone. On the circle let B(t)={t}²−{t}+1/6. The overlap w(t)=max(0,u−t)+max(0,u−1+t) obeys w(t)−u²=−(B(t+u)+B(t−u)−2B(t))/2 by direct piecewise expansion. As F=12−sqrt(2)(u−w), its centered orbit sum telescopes to boundary first differences of B, uniformly bounded in every interval of j. Consequently the empirical mean of D_j/j converges with error O(log J/J) through J, since the remaining integer errors are each less than 1/j. This is a literal irrational-rotation second-difference, not an unproved circle-discrepancy estimate.

## Exact replay

Integer checks: 1,000,000 literal arrival degrees, 400 fully covered levels j=0,...,399, 1,000 complete source-band sums versus the nine-candidate implementation, 100,000 three-branch checks versus candidate sums and rational enclosures of the strict error. Code:

```python
from math import isqrt
from collections import Counter
def count(j,rs):
    return sum(max(0,min((r+1)**2-1,(r+j+1)**2//2)
      -max(r*r,((r+j)**2+2)//2)+1) for r in rs if r>=1)
def phase_count(j):
    m=j+isqrt(2*j*j)
    return count(j,range(m-4,m+5))
c=Counter(isqrt(2*n-1)-isqrt(n) for n in range(1,1000001))
for j in range(400): assert phase_count(j)==c[j]
for j in range(1,1001):
    rmax=j+1+isqrt(2*(j+1)**2)
    assert phase_count(j)==count(j,range(1,rmax+1))
Q=10**40; b=isqrt(2*Q*Q)
assert b*b<2*Q*Q<(b+1)**2
for j in range(1,100001):
    z=isqrt(2*j*j); e=z%2; V=2*j*j-z*z
    D=max(10*j+z+e,12*j-1+(e-V)//2,12*j-z+(V+e)//2)
    assert D==phase_count(j)
    tL=j*b-z*Q; tU=tL+j
    assert 0<=tL<=tU<Q
    vL=min(b-Q,tL,Q-tU);vU=min(b+1-Q,tU,Q-tL)
    fL=12*Q*Q-(b+1)*vU;fU=12*Q*Q-b*vL
    assert j*fU-Q*Q < D*Q*Q < j*fL+Q*Q
```

## Three archive comparisons and peer bridge

* [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): irrational base here enters through a true floor coordinate, not just a continuously interpolated count.
* [Recurrence taxonomy](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): finite transfer can require a nonperiodic phase; the exact formula should not be mistaken for an ordinary constant-coefficient Fibonacci recurrence.
* [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10): here the relevant quadratic norm is real V=2j²−z² and the additional parity e matters.
* [Peer's bounded staircase half-disc](https://github.com/eliottcassidy2000/each-problem/commit/f717b4dc86a15ee92d621db3e61128060c789e9f) likewise retains shell parity before taking a geometric limit. In our square-sum level bank the number of intersecting bands stays bounded, so the phase survives at leading order rather than averaging to a single area slope.

Possible next test: derive the exact three-branch formula for arrivals a+b an integer k-th power (k≥3), and distinguish their phase law from actual Hamiltonian ports. This is not a result about arbitrary prescribed endpoints.
