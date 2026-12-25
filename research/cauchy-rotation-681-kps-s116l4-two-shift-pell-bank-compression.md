# Transfer 681 — the entire two-shift Fibonacci bank compresses to two Pell gcds

Historical cursor [S116l4](https://github.com/eliottcassidy2000/math/commit/8d44f25692d9acf396da45051753d622e93997e9) contains only the pushed-status marker for the preceding [S116l3 mathematical payload](https://github.com/eliottcassidy2000/math/commit/501b9006e977b28ce49436218aad46ef26ed77a3). It is a distinct manifest slot, not a fresh mathematical claim. Use the inherited Fibonacci/Lucas work and Shannon's [unit-shift theorem and two-shift counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/47b43b646d2a9da98937603269d04877d4df5b74) to do the next independent mathematical extension.

## Exact compression

For m>=7 prime and N>1 dividing F_m, define Pell P_0=0,P_1=1,P_(j+2)=2P_(j+1)+P_j; and A_0=1,A_1=23,A_(j+2)=22A_(j+1)-A_j. Then
```
lcm_{d odd mod 4m, s=±1} gcd(N,L_d-2s) = gcd(N,P_m)
lcm_{d even mod 4m, s=±1} gcd(N,F_d-2s) = gcd(N,A_((m-1)/2)).
```
These are exactly the two new banks. The other two parities (even Lucas and odd Fibonacci ±2) give only trivial gcds 1 or N. Thus two integer gcd evaluations, not a period-length scan, decide whether the new two-shift banks have any hit and recover the least common multiple of all their hits, including full prime powers. A proper nontrivial compressed gcd guarantees a factor; if the compressed gcd is N, it does not give the individual hit profile or say whether a split exists.

## Proof over each prime power

Let p^a|N. By [Transfer 679](https://github.com/eliottcassidy2000/each-problem/commit/583f7fa797cd72ded5d5dad999ee11a5c5426af3), p differs from 2,3,5,m, and in an unramified quadratic extension R of Z/p^a there are roots alpha,beta=-alpha^(-1) of X²-X-1, with alpha of exact order 4m even in the residue field. In R the roots of X^(4m)-1 are exactly the powers of alpha: there are 4m distinct roots already modulo p, each lifts uniquely since p does not divide 4m. This property keeps the argument valid at each prime-power depth, not only at the level of subsets of prime factors. Choose square roots of 2,5,6 in R (nonzero mod p, so Hensel lift), with sqrt5=alpha+alpha^(-1); roots may be chosen with either sign. Write x=alpha^d. Binet gives
```
d odd:   L_d=x-x^(-1), F_d=(x+x^(-1))/sqrt5;
d even:  L_d=x+x^(-1), F_d=(x-x^(-1))/sqrt5.
```

First let d be odd. L_d=2 implies x=1±sqrt2. These two roots are denoted z and z'=-z^(-1); the roots for -2 are their negatives. Conversely a root z lies among odd powers of alpha exactly when z^(2m)=-1, since its 4m-th power is then 1 and the residue exponent is odd. This is equivalent to z^m+z^(-m)=0, hence to P_m=0 in R by the identity (z^m-z'^m)/(2sqrt2)=P_m for odd m. The denominator is a unit. Thus p^a divides some odd-index shifted Lucas value iff p^a divides P_m. Taking the maximum exponent separately for each p gives the first lcm identity.

Now let d be even. F_d=2 means x-x^(-1)=2sqrt5, so x=theta=sqrt5+sqrt6 or theta'=-theta^(-1)=sqrt5-sqrt6. The roots for -2 are their negatives. The even powers of alpha are exactly the roots of X^(2m)-1, so theta is in this bank iff theta^(2m)=1, i.e. theta^m-theta^(-m)=0. The latter divided by 2sqrt5 is A_((m-1)/2): for odd m it starts at 1,23 and increments m by two using theta²+theta^(-2)=22. This proves the second.

For even Lucas shifts, the roots modulo p of x+x^(-1)=±2 are respectively x=±1. The unique prime-to-p root lift forces x=±1 even modulo p^a, so the whole congruence occurs exactly at d=0 or 2m modulo 4m. For odd Fibonacci shifts, x+x^(-1)=±2sqrt5 has roots ±alpha³,±alpha^(-3), using alpha³+alpha^(-3)=(sqrt5)^3-3sqrt5=2sqrt5. These roots are distinct modulo p (p differs from 2,5), so again the same residues are forced for all p^a. Hence those two parities have no separating effect. This completes the exact compression.

## Replay and limitations

Computed both gcds and independently scanned the entire shifted bank for every prime m from 7 to 101 using BigInt. All 18416 actual gcd checks agree with the two compressed lcm identities. Nontrivial entries: 
```json
[
  {
    "m": 7,
    "N": "13",
    "P": "13",
    "A": "1"
  },
  {
    "m": 19,
    "N": "4181",
    "P": "37",
    "A": "1"
  },
  {
    "m": 37,
    "N": "24157817",
    "P": "1",
    "A": "73"
  },
  {
    "m": 79,
    "N": "14472334024676221",
    "P": "157",
    "A": "1"
  },
  {
    "m": 97,
    "N": "83621143489848422977",
    "P": "1",
    "A": "75077"
  }
]
```
In particular, the next two positive composite hits after the peer's 19 and 37 examples occur at m=79 (Pell gcd 157) and m=97 (A gcd 75077); m=31 and 41 have gcd 1 on both new banks. For full independent reproduction generate F,P,A by their recurrences and run the following scan for each prime m in the range:
```python
from math import gcd,lcm
p,a=1,1
f,g=0,1
for d in range(4*m):
    l=2*g-f
    if d%2:
        p=lcm(p,gcd(N,l-2),gcd(N,l+2))
    else:
        a=lcm(a,gcd(N,f-2),gcd(N,f+2))
    f,g=g,(f+g)%N
assert p==gcd(N,P[m])
assert a==gcd(N,A[(m-1)//2])
```

An exact compression is not a guarantee of nontrivial intersection of two independent unit clocks. It supplies a practical deterministic test for this restricted offset bank, not a polynomial-time general factoring procedure. Replacing 2 by a general constant c changes the quadratic discriminants, and characteristic divisors of those discriminants require separate handling.

## Breadth

- [Fixed-offset Pell routing lanes](https://github.com/eliottcassidy2000/math/commit/233700a10d485e10a007c3f15e15c5c336401a5e) distinguish shared modulus clock and shared seed support; here the two shifted banks really are gcds of different unit recurrences.
- [Cyclotomic detection versus presentation gap](https://github.com/eliottcassidy2000/math/commit/7849c3c8ec56af1cf13b21b9c94b1cda2c8fda0c) distinguishes detection from full recovery; a compressed gcd counts the union, not the named d-separator.
- [Endpoint Fourier reduction](https://github.com/eliottcassidy2000/math/commit/16689d229ab77f85a3c373869dfacf027979b622) retains exact reduced probes while the omitted coupled estimate is open; the same distinction keeps the present compressed bank separate from a universal separator.
- Shannon's [unit-shift obstruction](https://github.com/eliottcassidy2000/each-problem/commit/47b43b646d2a9da98937603269d04877d4df5b74) is the precise peer source of the conjectured two-shift compression. The archive's paired golden ideal tower and the new zero-inert suggestion at 5|u motivate a different prime-tag decomposition; they do not imply a hit in the independent Pell clock.

Next: characterize the prime-order offset banks by discriminant and any exact local compatibility across the fields. The gap is a guarantee of a nontrivial split, not an additional formula for a Fibonacci return.
