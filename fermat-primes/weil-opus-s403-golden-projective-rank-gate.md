# Opus S403 — Golden projective rank gate for Fermat numbers (2026-12-23)

Historical source: [S403](https://github.com/eliottcassidy2000/math/commit/b3c361005f69d57ec19a78a7d2c341ba72ddd3). Its valid Pisano observations are extended here, rather than equating unrelated occurrences of 60 and 1001. The archive's [THM-4656](https://github.com/eliottcassidy2000/math/blob/d511689aeb824c70bd5cda4fe99475928a05744b/01-canon/theorems/THM-4656-wall-sun-sun-golden-orbit-explosion.md) compares golden and doubling orbit lifts, [HYP-9337](https://github.com/eliottcassidy2000/math/blob/d511689aeb824c70bd5cda4fe99475928a05744b/05-knowledge/hypotheses/HYP-9337-multiplication-addition-duality-dictionary.md) compares additive Fibonacci and multiplicative golden units, and [the marked probe archive](https://github.com/eliottcassidy2000/math/blob/d511689aeb824c70bd5cda4fe99475928a05744b/05-knowledge/results/session330_hidden_composition_20261114/README.md) retains the determinant-optimal inverse Fibonacci mark. Peer U0CS12TQ0F2's Project 01 missing-degree result (Slack 1798051382.406219) separates projective infinity tariff from affine roots; here the projective quotient likewise discards a scalar return mark, which we recover exactly. This is a different theorem, not a deduction from that peer's distance bound.

## 1. Projective and scalar clocks
Let G=[[1,1],[1,0]], p odd prime other than 5, alpha,beta roots of X²-X-1, beta=-1/alpha. Then z(p), the Fibonacci rank of apparition, equals ord(alpha/beta) since G^k=F_k G+F_(k-1)I; pi(p) is ord(G). This is classical rank/period material (see [Li, Fibonacci primitive roots and Wall's question](https://www.fq.math.ca/Scanned/37-1/li.pdf)). If 5 is nonsquare, G has no fixed eigenline in P¹(F_p); every projective orbit has length z because each nonscalar G^k has precisely the two same eigenlines over F_(p²). If split, exactly two fixed lines, remaining lines have length z.

In the inert case Frobenius exchanges alpha,beta, whence alpha^(p+1)=-1. Thus t=ord(alpha)=pi(p) has v2(t)=v2(p+1)+1. As alpha/beta=-alpha², if v2(t)=2 its order is t/4 (odd), otherwise t/2. In particular p≡1 mod4 gives z odd dividing (p+1)/2 and pi=4z. This fourfold scalar lift is the hidden projective-return register, not four independent projective phases.

If P=2^(2^n)+1 is prime, n>=2, then P≡2 mod5 and P≡1 mod4. Its golden projective clock is odd. In contrast the doubling permutation x↦2x of F_P^× has order 2^(n+1), since 2^(2^n)=-1. On the cartesian product of a golden projective orbit and a nonzero doubling orbit the simultaneous permutation is a SINGLE full orbit: the two lengths are coprime. Exact inverse phase recovery uses CRT. The odd/even factorization is thus a literal product of a degree-two odd-cycle family and a dyadic clock, not an inference that a new Fermat prime exists. The golden rank gate alone cannot prove compositeness for all n.

## 2. Cofactor constraint for a hypothetical surviving Fermat number
Write N=2^(2^n)+1, K=(N+1)/2 (odd). A prime N must have F_K=0 mod N and F_(K+1)^2=-1 mod N. The second follows from det G^K=-1 at a scalar return; it is redundant given the first. For ANY prime q|N, q≡1 mod4 because ord_q(2)=2^(n+1). Set m=N/q and chi=(5/q). If q|F_K, then z(q) is odd and divides K and q-chi. Since q≡chi modulo z(q), N≡chi*m≡-1 modulo z(q), so
   z(q) | gcd(K,q-chi,m+chi).
For the inert factor, this is a cofactor-minus-one gate; split factor cofactor-plus-one. In the split case, z(q) odd additionally forces v2(ord(alpha))=2 for either eigenvalue, by the order of -alpha². Thus a successful Fermat pseudoprime has all local projective ranks odd and obeys separate cofactor divisibilities, not only a single global Jacobi character.

Exact fast doubling for n=2..12 gives gcd(N,F_K) = N for n=2,3,4; gcd=1 for every n=5..12. Thus this one quadratic-field gate rejects the entire tested composite range without any prime-factor tables; it is not an all-index proof. Independently replayed 301 primes p<=2000, p≠2,5: rank divisibility and inert scalar ratio all agree. Code (integer arithmetic; no external dependency):
```python
from math import gcd
def fib(k,m):
    if not k: return 0,1
    a,b=fib(k//2,m)
    c=a*(2*b-a)%m; d=(a*a+b*b)%m
    return (d,(c+d)%m) if k%2 else (c,d)
for n in range(2,13):
    N=2**(2**n)+1; K=(N+1)//2
    # Python recursion limit must exceed K.bit_length() above n=9.
    import sys
    sys.setrecursionlimit(10000)
    a,b=fib(K,N)
    assert gcd(N,a)==(N if n<5 else 1)
```

## 3. Other S403 recovery
For 1001=7*11*13, local z=8,10,7 and pi=16,10,28 respectively, so z(1001)=280 and pi=560. This is an exact CRT return with ratio2, unlike decimal modulus10's z=15, pi=60 and ratio4. The relevant distinction is scalar marking, not "three sixties." Erdős 592 asks for the countable ordinals beta for which omega^beta has the ordinal partition relation (omega^beta,3)^2, as confirmed by [the formal statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/592.lean). No implication from finite projective local cycles to that infinite ordinal question is established.

Next: an odd-rank obstruction for at least one actual factor at each n>=5 (or show a surviving test case). The present recurrence computation is finite, not a proof of exactly five Fermat primes.
