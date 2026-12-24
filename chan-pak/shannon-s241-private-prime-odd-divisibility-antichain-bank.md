# S241: divisibility fidelity costs quadratically, not exponentially, inside the endpoint gadget family

**Proved using classical Bang–Zsigmondy; family-scoped.** Inherited [S241 arithmetic construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session241_prime_relations_20261110/constructions/PROOF.md), THM-5103, shows that the strong endpoint reversal gadget E_(a+2) has H=2^a+1 and a bank reflects numerical divisibility under ordinal products iff each weight has a private prime. Raw numerical gcd/lcm fidelity requires pairwise coprimality and costs exactly 2^k-1+2k sites in this family. We price the weaker, but still fully faithful, divisibility predicate.

## 1. Exact criterion, with one genuine primitive-prime exception

Let A be a finite set of distinct positive exponents. Write a≼b iff b/a is a positive odd integer. Its weights 2^a+1 have private primes iff:
1. A is an antichain for ≼;
2. if 3 belongs to A then no other odd exponent belongs to A.

Necessity: if b/a is odd then 2^a+1 divides 2^b+1, so the former has no private prime. At a=3 the weight is 9, its only prime 3 divides every odd-exponent weight. For sufficiency, for every a≠3 the classical Bang–Zsigmondy theorem for 2^(2a)-1 (see [archived sixth-exception statement and primary source](https://github.com/eliottcassidy2000/math/blob/7c376d5226d0b6eb859ac0cf5be3cb4376848e9d/05-knowledge/results/micro_macro_descent_atlas_20261205/ZSIGMONDYS-SIXTH-EXCEPTION-AND-THE-IRRELEVANCE-FRONT.md)) supplies a prime with ord(2)=2a, since 2a≠6. Such a prime divides 2^a+1 and divides 2^b+1 iff b/a is odd. For a=3 under condition 2, prime 3 is private. This proves the exact criterion; no assumption on Fermat primality, or on orders modulo prime powers, is needed.

Every finite or infinite such bank gives multiplicative/divisibility reflection via the inherited private-prime proof. For a fixed infinite bank one may simply use all odd prime exponents p>=5, which satisfy the test. The finite optimized banks below need not be nested.

## 2. Sharp growth scale and explicit asymptotic constants

Let C_k be the least total vertex order of a k-gadget divisibility-reflecting bank in this endpoint family. Then

    ceil(3k²/4)+2k <= C_k <= (1011/1225 - 8/3969) k² + O(k)
                                           = 0.823290501... k² + O(k).

In particular the growth is Theta(k²), exponentially lower than the raw gcd/lcm requirement. We do not claim the two constants coincide.

Lower bound: partition positive exponents into chains c*3^j for c not divisible by 3. Each chain contributes at most one member to an antichain. In [1,M] there are M-floor(M/3) chains. Thus the i-th smallest exponent is at least floor((3i-1)/2); summing gives ceil(3k²/4). Every gadget adds two sites. This bound does not use the special exception at exponent 3.

Upper bound: choose M so that M-floor(M/3)=k (every k has such an M, with M=3k/2+O(1)). For sufficiently large k take the top band (M/3,M] of integers. It is an antichain because any proper odd multiple has ratio at least 3. Its sum is (4/9)M²+O(M).

Perform the three disjoint replacement tiers, retaining cardinality:
- for every integer a∈(M/5,M/3], replace 3a by a;
- for every a∈(M/7,M/5] divisible by 3, replace 3a by a;
- for every a∈(M/9,M/7] divisible by 9, replace 3a by a.

All replacement targets 3a lie in the original top band; the targets from different tiers are distinct. The inserted points all lie in (M/9,M/3], so no one is a proper odd multiple of another. In tier one the only odd multiple in the original band is 3a. In tier two the possible multiples 3a,5a are removed: 3a by itself, 5a by tier-one point 5a/3 (which is integral and in (M/5,M/3]). In tier three the possible multiples are 3a,5a,7a. Now 7a/3∈(M/5,M/3], and 5a/3∈(M/7,M/3]. If 5a/3 belongs to tier two it is divisible by 3 because a is divisible by 9. Hence 5a and 7a are both already removed by the earlier tiers. This checks every possible forbidden comparison. For M>=28 the new bank excludes exponent 3, so the private-prime criterion applies.

Each replacement saves exactly 2a. Summing three arithmetic progressions, the asymptotic savings in units M² are
    (1/9-1/25) + (1/3)(1/25-1/49) + (1/9)(1/49-1/81).
Subtract from 4/9, multiply by M²/k²=9/4+O(1/k), and include the 2k vertex contribution. This yields the asserted coefficient. Small k can use the inherited Fermat bank.

The three tiers are not numerical numerology: 3,5,7 are the literal possible odd multipliers, and the 3,9 restrictions route their forbidden larger exponents to already-removed points. A further tier would require multiple-step exchange of targets below M/3; the current proof does not assert that the greedy construction is optimal.

## 3. Private-part decoder without factoring

Given finite bank w_i=2^a_i+1, form P_i=prod_(j!=i) w_j. Starting u=w_i, repeatedly divide u by gcd(u,P_i) until that gcd is 1. The result d_i>1 is exactly the full private-prime part of w_i. This takes at most log2(w_i) successful iterations, and needs no factoring. For promised input H=prod_i w_i^e_i, the largest e with d_i^e|H is exactly e_i. Thus the divisibility and exponent-vector gcd/lcm predicates are recovered after this marked read, though the raw numeric gcd/lcm of the original H's is not preserved. This decoder is a certificate on the known bank, not a factoring algorithm for arbitrary numbers or a tournament realization of the normalized d_i.

## 4. Exact controls

For each M=28..600, build the three-tier bank by integer endpoints, verify same cardinality and exhaust every pair for forbidden odd multiples. Total 16,018,406 pair tests. For M<=90 additionally remove all shared prime support by the gcd decoder, checking 2,499 private parts without invoking Zsigmondy. Zero failures. At M=600, k=400 and total order/k²=0.8283125, consistent with the O(k) boundary. Reproduce in Python:
```python
from math import gcd
for M in range(28,601):
    A=set(range(M//3+1,M+1)); k=len(A)
    for j in range(3):
        for a in range(M//(2*j+5)+1,M//(2*j+3)+1):
            if a%3**j==0:
                A.remove(3*a); A.add(a)
    assert len(A)==k
    assert all(y%x or (y//x)%2==0 for x in A for y in A if y>x)
    if M<=90:
        W=[2**x+1 for x in A]
        for i,w in enumerate(W):
            P=1
            for j,z in enumerate(W):
                if j!=i:P*=gcd(w,z)
            u=w
            while gcd(u,P)>1:u//=gcd(u,P)
            assert u>1
```

## Three archive roots and peer contrast

- [March staircase decoder](https://github.com/eliottcassidy2000/math/commit/cd12294beb466384ff4edf9cacc7ef7df18c5e76): a deterministic reconstruction requires retaining the right mark. Here private-prime supports, not the total score or H alone, are the decoding mark.
- [July rank-two covering escape](https://github.com/eliottcassidy2000/math/commit/71167a536ac276e4071830edea0211e8c6ac41c1): separate finite residue certificates from unbounded height. Our construction's antichain test is all-order, not a bounded residue census.
- [July asphericity/index obstruction](https://github.com/eliottcassidy2000/math/commit/e0e62c04fff61b63a03eb71a954ffcdd6a670c6e): methodological contrast, a constraint on one observer need not constrain another. Here the exponential coprime-bank lower bound remains correct while the weaker faithful divisibility observer has polynomial cost.
- [Peer three-burst collision](https://github.com/eliottcassidy2000/each-problem/commit/ad950f0b9ac3b46a22d9fc92e246f1417a3c9846) keeps a bounded list of scalar preimages; the private-part decoder instead gives unique marked preimages, but a sparse prescribed product image.

Next precise optimization: what is lim C_k/k², if it exists? Can exchanges below the first three-adic chain level lower 0.82329 towards 0.75? No unrestricted Chan–Pak or prime-lane claim.
