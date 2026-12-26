# The second-totient cutoff of every binary repunit

Archive transfer 862/5413, index 598 (raw 599): [Opus March 16 S90ef](https://github.com/eliottcassidy2000/math/commit/8dfbb98c1be94c15611ab31f3b7b6c71d91a6fb7). The retained record is the commit subject (metadata-only diff): it singles out 31, phi(31)=30, phi(phi(31))=8 and the 32-ion boundary. Here is a literal arithmetic cutoff, not an identification of Bott periodicity or Cayley-Dickson algebras with totients.

## Theorem (all positive exponents, unconditional)

Write M_m=2^m-1 and phi^j for iteration, with phi(1)=1. Then

    phi^2(M_m) is a power of 2 iff m in {1,2,3,4,5,8,16,17,32}.

The first-iterate hits are exactly {1,2,4,8,16,32}, as proved in archived [THM-4801](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-4801-collatz-meets-the-constructible-polygons-trunk-five-initial-segment-principle-collatz-closed-family.md). Thus exactly three new exponents enter at the second iteration: 3,5,17. In particular M_5=31 is the unique binary repunit with second totient 8. This is an initial-run theorem, independent of whether any Fermat primes beyond the five known ones exist.

### Proof

Use two elementary facts: (i) phi(N) is a power of 2 iff its odd part consists of distinct Fermat primes; (ii) A|B implies phi(A)|phi(B). The first follows from multiplicativity and p-1 a power of 2 iff an odd prime p is a Fermat prime; the second follows prime-power by prime-power.

Suppose phi^2(M_m) is dyadic. Then every odd prime dividing phi(M_m) occurs once and is a Fermat prime.

1. If m has an odd prime divisor q and m is composite, choose a prime r with order q for 2 modulo r (any prime divisor of M_q has that order). If m != 6, [Bang–Zsigmondy](https://www.maths.ed.ac.uk/~chris/papers/n_squared6.pdf) supplies a prime s of order exactly m. These are distinct, both divide M_m, and both r-1 and s-1 are divisible by q. So q^2 divides phi(M_m), contradiction. At m=6 directly M_6=63, phi(63)=36, phi(36)=12. (This uses the classical exceptional exponent 6 and no assertion about prime density.)
2. If m=q is an odd prime, then every prime factor r of M_q has order q, whence q|(r-1). Two distinct prime factors would again give q^2|phi(M_q). A binary repunit M_q with q>=3 cannot be a proper prime power: even exponent would make it a square, impossible modulo 8; odd exponent e>1 would give 2^q=r^e+1=(r+1)(r^(e-1)-r^(e-2)+...-r+1) with the second factor odd and >1. Hence M_q must be prime. It follows that phi^2(M_q)=phi(2^(q-1)-1). By THM-4801 this is dyadic iff q-1 belongs to {1,2,4,8,16,32}. Only q=3,5,17 are odd prime choices, and their M_q are prime (trial division suffices).
3. Otherwise m=2^a. For a<=5 the initial-run formula M_{2^a}=product_{i<a} F_i gives phi(M_m)=2^(m-1), so the second iterate is dyadic. For a>=6, M_m is divisible by F_5=641*6700417. The latter factor is prime and 6700417-1=2^7*3*17449, where 17449 is prime but 17449-1=2^3*3*727 is not dyadic. Thus 17449|phi(M_m), and phi(phi(M_m)) is divisible by 17448, which is not dyadic. This excludes every later dyadic exponent through one fixed obstruction, not merely a finite test.

No others remain. QED.

Exact table (m, phi^2(M_m)):
    1 : 1
    2 : 1
    3 : 2
    4 : 4
    5 : 8
    8 : 64
    16 : 16384
    17 : 32768
    32 : 1073741824

## All-depth lower bound from the divisor board

For any odd prime q, write m=q^a u, q∤u. For each divisor d|m with d>1 and d!=6, a distinct prime r_d has order d for 2. The named primes are distinct because one prime cannot have two orders. Each contributes at least v_q(d) to v_q(phi(M_m)), so

    v_q(phi(M_m)) >= tau(u)*a*(a+1)/2 - 1[q=3 and 6|m] = B_q.

For a=0 this is zero (the exception cannot apply). Since v_q(phi(N))>=max(v_q(N)-1,0), induction gives

    v_q(phi^j(M_m)) >= max(B_q-j+1,0)   for every j>=1.

Whenever B_q>0 the first dyadic iterate has index at least B_q+1. For m=q^a the lower bound grows quadratically with a, so there is no universal bound on the number of totient rounds required to enter the dyadic tower of binary repunits. This makes the distinction between counting primitive suppliers and actually knowing their multiplicities explicit. It is a lower bound, not an exact unrestricted height formula.

## Exact finite replay

Trial-divide all M_m and their totients for 1<=m<=40, then check the nine hits. Separately trial-divide 641,6700417,17449,131071. All four are prime, and the factors of their predecessors are respectively 2^7*5, 2^7*3*17449, 2^3*3*727, 2*3*5*17*257. Code (Python 3):

```python
def factor(n):
    p=2; result=[]
    while p*p<=n:
        if n%p==0:
            e=0
            while n%p==0:
                n//=p; e+=1
            result.append((p,e))
        p=3 if p==2 else p+2
    if n>1: result.append((n,1))
    return result
def phi(n):
    r=n
    for p,e in factor(n): r=r//p*(p-1)
    return r
def dyadic(n): return n>0 and n&(n-1)==0
assert [m for m in range(1,41) if dyadic(phi(phi((1<<m)-1)))] == [1,2,3,4,5,8,16,17,32]
for p in [641,6700417,17449,131071]:
    assert factor(p)==[(p,1)]
assert 641*6700417==(1<<32)+1
assert 6700417-1==128*3*17449
assert 17449-1==8*3*727
```

The JS equivalent was executed exactly using BigInt, 40 complete factorizations at each iterate and the four named prime checks. The proof handles the infinite complement.

## Cross-index and boundaries

* [Initial-segment trunk (THM-4801)](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-4801-collatz-meets-the-constructible-polygons-trunk-five-initial-segment-principle-collatz-closed-family.md): first-iterate theorem credited, the second changes the condition from no odd suppliers to no repeated/non-Fermat suppliers.
* [Five returning Fermat addresses](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/five_return_fermat_aliquot_20261208/README.md): the 31 nonempty masks and the two zero addresses under reduction mod31 are an actual finite symmetry; the present classification instead retains absolute prime multiplicity and cannot be inferred from that clock.
* [Repunit degree law THM-4749](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-4749-the-repunit-degree-law-phi-2-of-2-is-the-triangle-phi-3-of-2-is-the-gap-and-fermat-products-reverse-the-order.md): repunit support selects stable polynomial degree in a different tournament problem, here primitive-divisor support supplies a lower bound for iteration depth.
* [Gauss's dyadic denominator CRT split](https://github.com/eliottcassidy2000/each-problem/commit/d02628688e5154f0d549cad4559894762895a746) distinguishes even order from a common half-turn; the present obstruction also depends on named orders, not only an aggregate modulus. Neither result transfers without its actual prime-factor interface.

Searched each-problem and supporting math, abstract-structures, numerology, translations for second totient/Mersenne, constructible and primitive-divisor terms. Closest prior result is THM-4801. This extends it without claiming historical priority. No proof of Fermat-prime completeness, Collatz, or a Bott-periodicity equivalence is asserted.
