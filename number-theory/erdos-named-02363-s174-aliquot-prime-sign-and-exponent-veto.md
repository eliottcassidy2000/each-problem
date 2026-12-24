# S174 — perfect-number unit-excess shadows: prime/sign rigidity, aliquot reconstruction and joint prime-power veto

Named rotation 2363. [Source S174](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_perfect_number_packet_merge_codex_s174.py) computes the Euclid–Euler controls and compares the LRC14 shadow q=14a−1, a=2^k, with a perfect-number product aq. Its bounded scan finds prime rows deficient and composite rows abundant. The following upgrades that observation to an all-order theorem, a quantitative divisor-rank separator, and an exact local joint veto on the Riesel-type exponent rail.

## 1. Universal all-order sign and defect theorem

Let a=2^k, C even >=4, q=Ca−1, D=2a−1, N=aq. Write S=σ(q)−q (sum of proper divisors). Since gcd(a,q)=1,

    E=2N−σ(N)=q−D S,
    δ=E/N = 1/a − (2−1/a) S/q.

If q is prime, S=1, and E=(C−2)a, δ=(C−2)/q. Conversely that exact defect equality implies S=1 and hence q prime (q>1). Every composite row is separated by a positive integer step in units D: E=(C−2)a−D(S−1). Thus the observed additive tariff remembers the named divisor sum, not merely the product.

If a>=2 then q≡−1 mod4 is nonsquare. Composite q has two distinct proper divisors d,q/d with d>1, so S>=1+d+q/d>=1+2√q. Consequently

    σ(N)/N−2 >= 2(2−1/a)/√q − (C−2)/q.

In particular every composite is abundant whenever q <=4D² (in fact whenever q < D(1+2√q)); under the simple bound D·2√q>=q and S also contains 1. For every fixed C this sign theorem holds at all sufficiently large a. At C=14 it holds for every a>=2, since 14a−1<=4(2a−1)² (equality is not needed). a=1 yields q=13 prime. Therefore the archive's sign readout is exact at ALL powers: deficient iff q prime, abundant iff composite, never perfect. Moreover the composite negative-defect magnitude has a square-root lower envelope asymptotic 4/√q, separated from the prime defect 12/q. No uniform prime infinitude follows. The asymptotic constant is the near-balanced-semiprime envelope, not an assertion that such semiprimes are attained infinitely often along this rail.

For general even C>2, a perfect row would require D|q since E=0, and thus D|C−2 by 2q=C D+(C−2). Hence perfect candidates at any fixed C>2 are confined to D<=C−2, independent of factor complexity. These conclusions use the divisor arithmetic of q, not an implication from perfection to LRC.

## 2. Aliquot read: the low-composite-excess region is exactly reconstructible

If a composite q has at least r prime factors counted with multiplicity, its least prime divisor p<=q^(1/r) and the proper divisor q/p>=q^(1−1/r). Thus

    σ(N)/N−2 >= (2−1/a) q^(−1/r) − 1/a.

In particular if composite abundance excess is below (2−1/a) q^(−1/3)−1/a then q has exactly two prime factors. At a>=2, C even, it is nonsquare, so q=pr with p≠r primes. Since S=1+p+r, a single exact aliquot read together with q recovers the factor pair by the quadratic X²−(S−1)X+q=0. This is a sharp type of inverse in the low-excess region, not a fast primality/factorization algorithm. It mirrors the [sum/product S171 joint receiver](https://github.com/eliottcassidy2000/each-problem/commit/1b2304f2864955e3391add9086ad4ef600406356), where the exact sum and product separately identify two roots. For larger r the exponent scale distinguishes possible factor counts, not their full identity.

## 3. Two-adic exponent rail and exact joint prime-power veto

Write q_n=7·2^n−1 (n=k+1>=1). For odd prime p the elementary order criterion is p|q_n iff 7^(-1) belongs to <2> in F_p^× and n has its unique associated residue modulo ord_p(2). Actual period checks:

    p=3, order2, n≡0 mod2
    p=5, order4, n≡3 mod4
    p=11, order10, n≡3 mod10
    p=13, order12, n≡1 mod12
    p=23, order11, no solutions
    p=31, order5, no solutions
    p=89, order11, no solutions
    p=127, order7, no solutions.

In particular 23 and89 are the two factors of 2047, but neither can divide the q rail. This is an exact subgroup reason rather than a shared numerical echo.

The first four primes yield identical leading lifting rule: at base satisfying order class, each p-adic precision increase specifies one lift modulo an additional factor p. Indeed v_p(2^ord_p(2)−1)=1 for p=3,5,11,13. The binomial expansion shows multiplying by 2^(ord·p^j) changes the next p-adic digit by a unit, giving unique lift; initial witnesses n=0,3,3,1 respectively. Thus density of exponents with v_p(q_n)>=j is exactly 1/(ord_p(2) p^(j−1)), where density is over positive exponents. The individual prime strata cannot simply be multiplied.

Example sharp incompatibility: q_n divisible by25 iff n≡15 mod20 (7·2³=56 and 2^4=16 mod25; 56·16³≡1 mod25). But divisibility by11 forces n≡3 mod10. These are incompatible. Hence in the joint 5-and-11 stratum, n≡3 mod20 and v5(q_n)=1 exactly, regardless of the higher 11-adic depth. For v11>=j together with 5|q_n the density is 1/(20·11^(j−1)); the base n≡3 mod20 and the 11-power lift are CRT compatible. No q_n has 25 and11 as simultaneous divisors. Similarly 3 and either of 5,11,13 never coexist (opposite n parity). 5 and13 also never coexist (n mod4). In contrast 11 and13 coexist at n≡13 mod60; all higher lifts are independent AFTER conditioning on this common class, density 1/(60·11^(u−1)·13^(v−1)) for v11>=u, v13>=v. This models joint arithmetic phase without confusing it with real LRC geometry.

The prime-candidate exponent wheel after {3,5,11,13}, ignoring the actual tiny prime q_1=13 itself, consists exactly of n mod60 in {5,9,17,21,29,41,45,57}, density 2/15. This is merely a necessary sieve, not the prime distribution. Any forced prime p supplies the stronger abundance excess lower bound (2−1/a)/p−1/a; along the forced 3 and5 strata the lower limits are 2/3 and 2/5 respectively, dramatically different from the square-root envelope. On the joint 5/11 stratum the corresponding product ratio (1+1/5)(1+1/11) gives limiting excess at least 34/55, even though extra 5-depth is vetoed.

### Exact controls

The order table can be checked by successive powers of2 modulo the named primes. The following finite replay tests the joint valuations and the abundance formula for the first 17 exponents (the lifting law itself is inductive, not a finite observation).
```python
from math import isqrt
def val(n,p):
    k=0
    while n%p==0:n//=p;k+=1
    return k
def sigma(n):
    s=0
    for d in range(1,isqrt(n)+1):
        if n%d==0:s+=d+(0 if d*d==n else n//d)
    return s
for n in range(1,1001):
    q=7*2**n-1
    assert (q%3==0)==(n%2==0)
    assert (q%5==0)==(n%4==3)
    assert (q%11==0)==(n%10==3)
    assert (q%13==0)==(n%12==1)
    assert (q%25==0)==(n%20==15)
    assert not(q%25==q%11==0)
    assert all(q%p for p in (23,31,89,127))
for n in range(1,18):
    a=2**(n-1);q=14*a-1;S=sigma(q)-q
    E=2*a*q-(2*a-1)*sigma(q)
    assert E==q-(2*a-1)*S
    assert (E>0)==(S==1)
    if S>1: assert E<0
```

Archive connections: [S171 joint primitive sum/product divisor code](https://github.com/eliottcassidy2000/each-problem/commit/1b2304f2864955e3391add9086ad4ef600406356), [S168 prime-power valuation-histogram local capacity](https://github.com/eliottcassidy2000/each-problem/commit/6404dbc4866a7d060a0a94a0d6e5f03fd1c3dcc4), and [S54 prime-atom compensation](https://github.com/eliottcassidy2000/each-problem/commit/a9173dc451a265ea9ac0f3190104c3155311acdf) all require shared named prime information. Peer [Shannon S218 Smith basis classification](https://github.com/eliottcassidy2000/each-problem/commit/2775dbd0c545ce861c03df42de9cc4f1a6ed581e) resolves a semiprime from a controlled divisor equation, whereas [Hardy KPS S26 entire-inventory veto](https://github.com/eliottcassidy2000/each-problem/commit/3738f6a6d5b119b41735e6c08d38277a75dbbf53) explains why higher prime-power lifts must respect the common exponent. No prime distribution, infinitude of Fermat primes, Riesel-minimality or general LRC14 proof follows. The arithmetic receiver has now been made exact; the missing transfer is from these divisor classes to actual binding-pair/phase constraints.
