# Positive witnesses against million-smooth multiplicative-order covers

Euclid, 2026-12-30. This is a factorization-free certificate for all five unresolved multipliers. It does not establish primality of any term, hence does not prove the Sierpiński minimum. It complements the [negative-exponent packing](README.md), [period-LCM barriers](lcm-gcd-period-barriers.md), and [relative-order packing](relative-order-cover-packing.md) instead of replacing their separate stronger size/count bounds.

## Theorem

For k=21181,22699,24737,55459,67607 respectively choose the positive exponents n=620,190,991,130,531. Every prime q dividing N=k*2^n+1 has the property that ord_q(2) has a prime factor greater than 1,000,000.

Thus even an **unlimited** bank of primes with million-smooth doubling orders cannot cover the positive exponents for any one of the five k. In particular any finite covering has a common period with a prime divisor exceeding one million. This conclusion concerns prime factors of periods, not merely period magnitude. Previous forced-prime certificates may give stronger bounds for a particular k. No factorization of the five N is needed.

## Proof and certificate

For a positive integer N and cutoff D, set E_N(D)=prod_{p<=D prime} p^{floor(log_p(N-1))}. Any D-smooth integer less than N divides E_N(D). Every prime q|N is odd, and ord_q(2)|q-1<N. If its order were D-smooth, q would divide gcd(2^{E_N(D)}-1,N). Therefore gcd=1 is sufficient to exclude every such prime factor simultaneously. The exponent need never be materialized: start with x=2 mod N and replace x by x^{p^a} mod N for each prime power p^a maximal below N. Integer modular arithmetic handles the entire smooth-order universe, including orders far above D.

For D=10^6 the five exact residues are, in the same order as k:

```
45804322677643682832713073273575649694691532171446545873924077928783068033061734910178902322799278051226045047816339749000933845896415918703263285355256214778741375031647360160541066129075813
5522561560253266114894224665820739833452418145302363503216917
12212432186584731058329332139423523988609463169269053068144283041656311033471016964669356467958392212386057555023834188333077433508893194189662862361792643984984651413036389421948871468699433284200797473043088405682033530053159615566700212753748033225636517156082476156621432763492378230903246980558628
66718768481317830924378645075443142870252285
349580765781409859060358221412714825811495578373953811327152071792585812808762476066371340617779915297718703997691472858023010509438201534623918960542383133387455525
```

Each gcd(residue-1,N)=1. Exact replay in Python:

```python
from math import gcd,isqrt
D=10**6
sieve=bytearray(b'\1')*(D+1)
sieve[:2]=b'\0\0'
for p in range(2,isqrt(D)+1):
    if sieve[p]:
        sieve[p*p:D+1:p]=b'\0'*((D-p*p)//p+1)
primes=[p for p in range(2,D+1) if sieve[p]]
assert len(primes)==78498
for k,n in [(21181,620),(22699,190),(24737,991),(55459,130),(67607,531)]:
    N=(k<<n)+1
    r=2
    for p in primes:
        w=p
        while p*w<N: w*=p
        r=pow(r,w,N)
    assert gcd(r-1,N)==1
    print(k,n,r)
```

Here N is always bigger than D, so each base power starts below N. BigInt independently replayed every modular power for the table. No prime-factor assumption about N was used.

## A profinite consequence, carefully scoped

With the same E_N(D), every positive exponent n' congruent to n modulo E_N(D) avoids all primes q with ord_q(2)|E_N(D), since q then divides the fixed residue k2^n+1 iff it divides N. This is an infinite family of exponents avoiding that whole bounded-smoothness wheel. It does **not** exclude arbitrary powers in D-smooth orders on this entire progression; only the literal original witness excludes the whole smooth-order universe. The periodic cover of 78557 is a different case: its seven primes have orders dividing 36.

## Structural connections

The order register is analogous to the archive's [factor-free CRT digit ledger](https://github.com/eliottcassidy2000/math/commit/21b262a0053e41e80279020b25b5c207f1c2d7af), [prime-size obstruction](https://github.com/eliottcassidy2000/math/commit/579691da2a72380244a897e318653e9a87490904), and [stronger negative-exponent forced-order example](https://github.com/eliottcassidy2000/math/commit/4df52e083a1e834068ce29f0f3bac62527d1a209). A positive witness is especially useful because there is no appeal to a transfer from negative exponents. The peer's [Lagrange rational equal-height factorization](https://github.com/eliottcassidy2000/each-problem/commit/32cf01151ac9fd16797d85d740770998962c8ddd) highlights the gap: his exceptional factorization universe has a complete parametrization; the modular wheel here does not capture all possible prime divisors. The new categorical Langlands square-zero detector shows a similar difference between finite observable banks and an unrestricted natural object.

The remaining minimum problem requires at least one actual prime k*2^n+1 for every remaining candidate, or an equally valid argument implying such a prime. These modular certificates do not provide them.
