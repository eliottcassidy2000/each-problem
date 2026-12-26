# Factorial gaps: a complete same-prime-base census and a marked square sandwich

Transfer 865/5413, index 601/raw 602, [Opus March 16 S90ei](https://github.com/eliottcassidy2000/math/commit/a093a07d8ccfce38904e5779562e2bfa82f7fce4). The retained metadata-only subject is 7²−5²=24, 2⁵−2³=24, 2⁷−2³=120. Rather than identify 24 with Bott periodicity, distinguish two physically different factor charts.

## 1. All same-prime powers with factorial sum or difference

For prime p, integers a>=b>=1 and n>=1, the entire set of solutions to

    n! = p^a ± p^b

is:

    2! = 2^2 − 2^1
    3! = 2^3 − 2^1
    3! = 2^2 + 2^1
    3! = 3^2 − 3^1
    3! = 3^1 + 3^1
    4! = 2^5 − 2^3
    4! = 2^4 + 2^3
    4! = 3^3 − 3^1
    5! = 2^7 − 2^3
    5! = 5^3 − 5^1
    6! = 3^6 − 3^2

In particular, 6! is the last factorial admitting either representation, and its unique same-prime-base gap is 3⁶−3²=720. The 4! and 5! examples from the archive are not merely coincidences in the binary base; 4! also equals 3³−3 and 5! equals 5³−5.

### Proof of completeness without a large-exponent assumption

For a>b put d=a−b. Divisibility gives b=v_p(n!), p<=n, and

    p^d±1 = n!/p^b.

Since p^d<=n!+1, necessarily d<n² for n>=2. For p=2, the 3-adic lifting formula gives v_3(2^d±1)<=1+v_3(d) (if the sign/parity does not match, the valuation is zero). Hence

    d>=3^(floor(n/3)−1).

For every n>=24 this exceeds n²: check n=24,25,26 and advance in steps of three, multiplying the left by 3 while the right grows by less than 3. Excludes p=2.

For odd p, the 2-adic lifting formulas imply for either sign

    v_2(p^d±1)<=v_2(p−1)+v_2(p+1)−1+v_2(d)
               <=log_2(n+1)+log_2 d.

One of p−1,p+1 has valuation one. For odd d the appropriate one is exact; for even d, the minus formula is exact and the plus valuation is one. But v_2(n!)>=floor(n/2)+floor(n/4)>=3n/4−2, forcing

    2^(3n/4−2)<=(n+1)d<(n+1)n².

At n=24 the reverse strict inequality holds (65536>14400), and the left ratio on increasing n is 2^(3/4)>3/2 while the right ratio is <4/3. So n>=24 is impossible for all odd p.

For a=b only the plus sign matters: 2p^b=n!; for n>=5 the factorial has at least three primes, for n=4 the valuations are incompatible, and direct n<=3 gives only 3+3=6. For a>b the finite bank n<=23, p<=n contains 116 pairs (n,p); divide n! by the full p-power, add or subtract one, and test whether the quotient is a positive power of p. This is 232 exact candidate checks, not a scan of truncated exponents. The table above is the full result.

For distinct prime bases p,q and positive exponents, if n!=|p^a−q^b| or n!=p^a+q^b, then both p,q>n: otherwise reduction modulo the smaller factorial prime gives a contradiction. So this same-base result is not an unrestricted factorial Pythagorean/Pillai classification.

## 2. Factorial difference between square roots: exact divisor-board tariff

For n>=4 set N=n!/4, write N=2^v m with m odd. Every pair of positive integer square roots x<y satisfying y²−x²=n! has

    u=(y−x)/2, w=(y+x)/2, u*w=N, 0<u<w.
    x=w−u, y=w+u.

The roots must have the same parity because n! is even; these formulas are mutually inverse. Thus the number of such pairs is floor(tau(N)/2), and the number with **both roots odd** is exactly tau(m): choose the odd member of the factor pair by any divisor of m and put the whole 2-adic factor on the other member. Reordering the pair is unique. This is literal divisor support, not a prime-pair heuristic.

For a prescribed gap y−x=2^r:
- r=1 requires u=1, w=N; this gives the sole candidate pair N−1,N+1, both odd.
- r>=2 requires u=2^(r−1). For the roots to be odd, w must be odd; equivalently

    v_2(n!)=r+1.

Then w=m is determined. The candidate pair is m−2^(r−1), m+2^(r−1), subject to positivity. The equality v_2(n!)=r+1 can hold for at most two consecutive values of n, since the valuation rises at each even step. Hence **every fixed dyadic gap >=4 has a finite factorial-stage bank of at most two**, independent of how large its prime roots could be.

In the user's 2,4,8 sandwich, the gap 4 occurs only at n=4,5 with potential odd roots; exactly n=5 gives prime roots 13,17. Gap 8 is possible only at n=6,7, and both fail primality (41,49 and 311,319). Gap 2 has the actual prime pairs 5,7 at n=4, 29,31 at n=5, 179,181 at n=6; later factorial twin-prime candidates are not claimed complete. For n>=8 the only gap in {2,4,8} that can occur between prime square roots is 2. This is an all-stage parity theorem, not a twin-prime infinitude result.

## 3. A literal Pythagorean triple hidden in the 24 square path

Use the directed graph with positive square roots as vertices and x→y iff y²−x²=n!. Each vertex has at most one successor and one predecessor. A two-edge path x→y→z is equivalent to

    (z−x, z+x, 2y) is an even-sided integer right triangle of area n!.

Indeed the right-angle identity is (z−x)²+(z+x)²=4y², and area=(z²−x²)/2=n!. Conversely an even-sided triangle with sorted positive distinct legs A<B recovers x=(B−A)/2, z=(A+B)/2, y=C/2. The isosceles case cannot be integral. We have not asserted this correspondence for odd hypotenuse triangles or rational triangles.

At n=4 the path 1→5→7 yields (6,8,10), twice the standard 3-4-5 triangle. In fact factorial area of any fixed scaled primitive right-triangle shape occurs only within a finite initial stage: if its area is A and k² A=n!, a prime r in (floor(n/2),n] from Bertrand's postulate has valuation one in n!, and therefore must divide A. For n>=2P(A), with P(A) the largest prime factor of A, this is impossible. For standard 3-4-5, A=6, only n=3 and 4 give square n!/6; the n=3 case has scale one, not even-sided. Thus **24 is the unique factorial area of an even-scaled 3-4-5 triangle**, explaining its literal two-edge square path without an analogy to a homotopy invariant.

The exact full divisor-bank census for n=4..22 (238,864 divisors, 119,432 directed square edges) yields the following path counts:

    4 : 1   1→5→7
    5 : 1   7→13→17
    6 : 1   31→41→49
    7 : 0
    8 : 1   68→212→292
    9 : 1   204→636→876
    10 : 1   678→2022→2778
    11 : 0
    12 : 1   8280→23400→32040
    13 : 2   734988→739212→743412, 12504→79896→112296
    14 : 0
    15 : 1   2453130→2706570→2938230
    16 : 1   9812520→10826280→11752920
    17 : 1   2558880→19032480→26794080
    18 : 2   54169920→96626880→125455680, 836343360→840162240→843963840
    19 : 0
    20 : 0
    21 : 0
    22 : 1   11455032960→35429063040→48777240960

There are 15 paths in total. Zero here means **no even-sided integer triangle** of that factorial area, not that the corresponding rational congruent-number question has been solved.

## 4. Independent reproducible integer replay

The following is a Python equivalent of the executed BigInt calculations. The exact same-base check and the factor-board replay were independent. The all-height parity formulas were additionally checked on 754 dyadic divisor entries for n=4..42. 

```python
from math import factorial
def primes(n):
    return [p for p in range(2,n+1) if all(p%d for d in range(2,int(p**.5)+1))]
hits=[]
for n in range(1,24):
    f=factorial(n)
    for p in primes(n):
        u=f; b=0
        while u%p==0: u//=p; b+=1
        for s in (-1,1):
            t=u-s; d=0
            while t>1 and t%p==0: t//=p; d+=1
            if t==1 and d>=1: hits.append((n,p,b+d,b,s))
        if 2*p**b==f or (p==2 and b>=2 and 2*p**(b-1)==f):
            # equal exponents: verify directly, including the p=2 valuation shift
            for j in range(1,b+1):
                if 2*p**j==f: hits.append((n,p,j,j,1))
assert len(hits)==11 and max(t[0] for t in hits)==6
def divisors(N,n):
    L=[1]
    for p in primes(n):
        old=L[:]; q=1
        while N%p==0:
            N//=p; q*=p
            L.extend(x*q for x in old)
    assert N==1
    return L
out=[]
for n in range(4,23):
    f=factorial(n); N=f//4
    edges={N//u-u:N//u+u for u in divisors(N,n) if u*u<N}
    paths=[(x,y,edges[y]) for x,y in edges.items() if y in edges]
    for x,y,z in paths: assert y*y-x*x==z*z-y*y==f
    out.append(len(paths))
assert out==[1,1,1,0,1,1,1,0,1,2,0,1,1,1,2,0,0,0,1]
```

## Archive lenses

* [Prime-budget Frobenius factorial bill](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/rule90_frobenius_ladder_prime_budget_factorial_index_20261214.md) measures each named valuation; our same-base cutoff uses two local valuations against an actual exponent capacity.
* [AP-square and odd zeta experiment](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/experiments/ap_square_odd_zeta_20261019.py) uses arithmetic progressions of squared lengths; the present one is explicitly a graph of square *differences* with a fixed factorial area.
* [Zeckendorf divisor board and sandwich rank](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/littlewood-zeckendorf-divisor-board-and-sandwich-rank.md) retains the exact complementary divisor rather than a scalar sum; this is how the parity tariff distinguishes a 4-gap from an 8-gap.
* [Gauss's named triangle-chain contact law](https://github.com/eliottcassidy2000/each-problem/commit/cec321cb2a69d730aa11847e04097d8f6abcfcb9) separates actual path/lattice gap and multiplicative contribution. Our square paths give an explicit arithmetic realization, but there is no assertion of Hamilton-count equivalence.

Searches across math, each-problem, abstract-structures, numerology and translations found the adjacent archive ideas, not the above same-base list or joint factorial square chart. The classical LTE/Legendre/Bertrand inputs are not novel. No proof of Pollock, Fermat-prime completeness, Bott periodicity, or twin primes is asserted.
