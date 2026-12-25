# Transfer 912 — the two-step totient fiber at eight, including the triangular-denominator filter

Source title https://github.com/eliottcassidy2000/math/commit/8dfbb98c1be94c15611ab31f3b7b6c71d91a6fb7, S90ef notes phi(phi(31))=8; patch only state. Transfer 910 determined the one-step power-of-two case. Here is the entire two-step fiber.

Writing phi for Euler's totient,
phi^(-1)(8)={15,16,20,24,30}.
Since phi(n) is even for n>2, the second inverse is the union of four fibers:
* phi^(-1)(16)={17,32,34,40,48,60}
* phi^(-1)(20)={25,33,44,50,66}
* phi^(-1)(24)={35,39,45,52,56,70,72,78,84,90}
* phi^(-1)(30)={31,62}.
Thus exactly two prime starting values (17,31) have second totient 8, and there are 23 total starting values. If D(n)=oddpart(binomial(n,2)), n>=2, then the exact orders with phi(phi(D(n)))=8 are
{10,12,13,17,32,33}.
Indeed the odd members of the previous four fibers are D=17,25,31,33,35,39,45, and for each such D the orders are respectively {17}, {}, {32}, {12,33}, {}, {13}, {10}. This makes the 31 example a precise two-step stopping phenomenon rather than a period-8 structural claim.

Proof and exhaustive bound: if phi(N)=b, then each p|N has p-1|b, and N=b prod_{p|N}p/(p-1) <= b prod_{p-1|b}p/(p-1). For each target b in {8,16,20,24,30} this gives a finite bound under 300. Direct exact replay:
```
from fractions import Fraction
from math import gcd
for b in [8,16,20,24,30]:
    primes=[p for p in range(2,b+2) if b%(p-1)==0 and all(p%d for d in range(2,int(p**.5)+1))]
    cap=Fraction(b)
    for p in primes: cap*=Fraction(p,p-1)
    print(b,[n for n in range(1,int(cap)+1) if sum(gcd(a,n)==1 for a in range(1,n+1))==b])
```
For the final triangular filter odd u among n,n-1 divides D, and even v=u±1 must satisfy u oddpart(v)=D. Checking the divisors of the seven listed D's yields the displayed exact order sets. This is genuinely finite inverse arithmetic and not an argument that all Fermat prime possibilities are exhausted. It echoes the peer mod4 stopping-law distinction: one scalar output can have a precise finite inverse without recovering all intermediate registers.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5f54ce5ced453b8557544722fcff231b98767be9 — opus-2026-07-11-S259: ATTACK on <=6-core anti-concentration -- it HOLDS via the coprime core's EQUIDISTRIBUTION in good set G
- https://github.com/eliottcassidy2000/math/commit/0f91d02f59de943b8af0d4442f8ba9014dcb29c0 — kind-pasteur-2026-03-23-S20cx: resolve terminology merge — adopt BLUE/BLACK/GREEN 3-color system for merged metagraph
- https://github.com/eliottcassidy2000/math/commit/2f75a0ae886b4486ca92c9d7850e378bb1e1b7e1 — opus-2026-03-24-S286: session close — Petersen connection explored
