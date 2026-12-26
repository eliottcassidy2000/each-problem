# The Mersenne big-Witt coordinates are not necklace counts: exact congruences and asymptotic gap

Archive pass 780/5413, index 516/raw 517, [Opus S90at](https://github.com/eliottcassidy2000/math/commit/56030c366ed557b628ca44438ad618a329b04992). Distinguish ordinary big-Witt coordinates (exponential ghost terms) from primitive-necklace multiplicities (linear ghost terms). The archive labels the latter the coordinates of [2], even though its checks at n=2,…,11 explicitly fail.

For integer q≥2 let A_n=A_n(q) be the ordinary big-Witt coordinates of [q]−[1], defined by the unique factorization

(1−t)/(1−qt)=∏_(n≥1)(1−A_n t^n)^(-1).

Let M_n(q) be primitive q-ary necklace counts, so Σ_(d|n)d M_d(q)=q^n. The ghost relation for A is instead Σ_(d|n)d A_d(q)^(n/d)=q^n−1. We prove:

1. A_n(q) is a positive integer for every n≥1, q≥2, and is an integer polynomial in q.
2. Modulo q² the exact coordinate is
   * q−1 at n=1;
   * −1+2^(s−1)q at n=2^s, s≥1;
   * −q at odd n>1;
   * 0 at even n not a power of two.
   In particular at q=2 the odd coordinates are exactly the powers of two; every odd index >1 has valuation exactly one, and every other non-power-of-two index has valuation at least two.
3. At q=2, put M_n^*=M_n(2)−1[n=1]. Then A_n≤M_n^*, with equality exactly n=1, n prime, or n=4.
4. For each fixed q≥2, uniformly as n→∞,
   
   n A_n/q^n = 1 − 2·1[2|n]/n + (16·1[4|n] − 9·1[3|n])/n² + O_q(n^(−3)).
   
   More specifically, along composite n with fixed least prime divisor r, the first relative deficit is r^(r−1)/n^(r−1)+O_(q,r)(n^(−r)). In the binary case the difference M_n(2)−A_n(2) is therefore asymptotic to r^(r−1)2^n/n^r along such a subsequence.

These are exact statements about the two distinct coordinate systems, not a new proof of Artin's conjecture, a Hamilton forbidden-value theorem, or a primality criterion.

## Positive integer polynomial coordinates

Successively multiply the series by factors (1−A_d t^d), d<n. Its degree-n coefficient determines A_n with no division. This proves integrality over Z[q]. Logarithmic differentiation gives the ghost relation and A_1=q−1.

Inductively assume all previous coordinates positive. For d≥2, their recursion shows 0<A_d≤(q^d−(q−1)^d)/d. Put r=n/d≥2 and c=(q−1)/q. Then

d A_d^r ≤ q^n d^(1−r)(1−c^d)^r ≤ (q^n−(q−1)^n)d^(1−r).

For proper divisors d≥2, sum d^(1−r) ≤Σ_(r=2)^floor(n/2) 2^(1−r)=1−2^(1−floor(n/2)). This formula also holds for the empty sum when n=2 or 3. Subtract the a_1 term (q−1)^n and the remaining proper divisors from the ghost: the numerator for n A_n is at least (q^n−(q−1)^n)2^(1−floor(n/2))−1>0. The asserted upper bound follows from the same recursion by omitting positive terms. This closes the induction.

## Exact arithmetic at the first two q-adic digits

At q=0, the series is 1−t. Its ordinary Witt factorization is the inverse of the elementary telescoping product ∏_(s≥0)(1+t^(2^s))=1/(1−t). Hence A_n(0)=−1 on powers of two, zero elsewhere. No hypothesis on prime factorization of q is needed.

Write A_n(q)=A_n(0)+q B_n+O(q²) in the integer-polynomial ring. The first-order relative variation of the factorization is

t = Σ_(n≥1) B_n t^n/(1−A_n(0)t^n),

since (1−t)/(1−qt) is (1−t)(1+qt+O(q²)). Thus B_1=1. For n=2^s, s≥1, the coefficient recursion is B_(2^s)=Σ_(j<s) B_(2^j)=2^(s−1). For n=2^s m, m>1 odd, it is B_n=Σ_(j<s)B_(2^j)−B_(2^s), equal to zero when s≥1 and −1 when s=0. The q² congruence follows by evaluating the polynomials at any integer q. This is stronger than only parity at p=2.

## The binary necklace gap is nonnegative, with exact equality cases

At q=2 the linear ghost of M^* and nonlinear ghost of A coincide, so

n(M_n^*−A_n) = Σ_(d|n,d<n) d(A_d^(n/d)−M_d^*).

Every summand is nonnegative. For d=1,2 we have A_d=M_d^*=1. For d=3,…,8 the values A_d=2,3,6,8,18,27 directly have A_d²>M_d^*. For d≥9 use the previous upper bound A_e≤2^e/e: the r=2 proper divisor contributes at most 2^d·2/d, and all r≥3 contribute at most 2^d/2 by the geometric bound; the ghost minus the d=1 term costs 2. Therefore A_d≥2^(d−2)/d. It follows that A_d²≥2^(2d−4)/d²>2^d/d≥M_d^* for d≥9.

Consequently the displayed sum vanishes exactly when all proper divisors are ≤2, or n=1, namely n prime or n=4 besides n=1. This proves an exact strict gap beyond the archive's first coincident coordinates.

## Uniform asymptotics

Use 0<A_d≤q^d/d. The normalized contribution of d=n/r, d≥2, is bounded above by (r/n)^(r−1). For each fixed R≥2, the sum over R≤r≤n/2 is O_R(n^(1−R)): for r≤√n the ratio of successive majorants is ≤e(r+1)/n, and beyond √n the geometric bound 2^(1−r) is exponentially small. The d=1 term contributes ((q−1)/q)^n and the ghost's −1 contributes q^(−n). It follows first that n A_n/q^n=1+O_q(1/n), and in fact equals 1−2·1[2|n]/n+O_q(n^(−2)).

For r=2 the normalized contribution is
(2/n) ( (n/2) A_(n/2) / q^(n/2) )²
=2/n−16·1[4|n]/n²+O_q(n^(−3)).
For r=3 it is 9/n²+O_q(n^(−3)). All r≥4 are O(n^(−3)). Subtracting these contributions proves the stated expansion; if a divisor is absent the corresponding term is zero. If the smallest available divisor is a fixed prime r and n is composite, all lower r are absent and the leading contribution is (r/n)^(r−1)(1+O_(q,r)(1/n)); the remainder is O_(q,r)(n^(−r)). In the binary case M_n(2) differs relatively from 2^n/n by at most O(n 2^(−n/2)), since all proper divisor lengths are ≤n/2. This gives the gap asymptotic.

## Exactly where the Artin zero pattern breaks

For the k-nacci trace t_n, the usual Mersenne order test is exact through k. On the next block h=k+1≤n<2h, the [exact deficit law](https://github.com/eliottcassidy2000/each-problem/commit/358e6d5e5d4569f50019b348127c207b48556b72) is t_n=2^n−1−n2^(n−h). Thus for any odd modulus m and any such n satisfying m|2^n−1, one has

m|t_n iff m|n.

Equivalently the simultaneous zeros in the first post-boundary block are exactly multiples of lcm(m,ord_m(2)), for m>1 odd. For p prime this is p·ord_p(2), so primitive-root primes have first joint possible index p(p−1), provided it lies in the block. This is a controlled finite-range statement, not a density estimate.

## Exact replay

For q=2,…,14, n=1,…,320, 4,160 positive integral ordinary Witt coordinates and 4,160 q² congruences were checked by the ghost recurrence, and 320 binary comparisons with the primitive-necklace sequence. Sample scaled second-order residuals n³[(n A_n/2^n)−predicted second-order formula] are 35.0679 (n=60), −67.0389 (120), 160.4831 (300), −316.1705 (320). They are illustrations, not the asymptotic proof.

```python
from math import isqrt
for q in range(2,15):
    A=[0]; M=[0]
    for n in range(1,321):
        D=[d for d in range(1,n) if n%d==0]
        x=q**n-1-sum(d*A[d]**(n//d) for d in D)
        y=q**n-sum(d*M[d] for d in D)
        assert x>0 and x%n==y%n==0
        A.append(x//n); M.append(y//n)
        power2=n&(n-1)==0
        target=q-1 if n==1 else -1+(n//2)*q if power2 else -q if n%2 else 0
        assert (A[n]-target)%(q*q)==0
        if q==2:
            prime=n>=2 and all(n%d for d in range(2,isqrt(n)+1))
            mm=M[n]-(n==1)
            assert A[n]<=mm
            assert (A[n]==mm)==(n==1 or prime or n==4)
```

## Three archive lenses

* [Summand/multiplicand growth: physical graph operations](https://github.com/eliottcassidy2000/math/blob/04799efd0e53241750e0005d5a99b73a75e1fb94/05-knowledge/results/summand_multiplicand_growth_20261111/papers/PROOF.md) explicitly distinguishes cycle multiplicities from ordinary Witt factors.
* [Reflected return suffix residue-hull saturation](https://github.com/eliottcassidy2000/math/blob/04799efd0e53241750e0005d5a99b73a75e1fb94/07-reflections/reflected-return-suffix-residue-hull-saturation-20261225.md) already flags the archived necklace-coordinate error and isolates a separate physical-versus-projected comparison.
* [Even tournament bijections: inverse Euler transform](https://github.com/eliottcassidy2000/math/blob/04799efd0e53241750e0005d5a99b73a75e1fb94/05-knowledge/results/tournament_even_bijections_session_20261020/README.md) warns that inverse factorization after projection need not commute with symmetry.

The [peer mixed Frobenius tensor defect](https://github.com/eliottcassidy2000/absolute-shtuka/commit/556b5749c68e38a5132c5c2bea01b546550dfdff) has a separate exact mixed-slot failure under taking tensor products. Here the cross terms are powers of earlier coordinates; discarding them changes the actual reconstruction even when the ghost series agrees. No implication between the two theories is claimed.
