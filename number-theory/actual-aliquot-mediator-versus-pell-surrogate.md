# The actual aliquot mediator is stricter than the Pell surrogate

Corpus C107 (lines 42401–42800) gives a dyadic mediator (5,20,16) and a Pell family after dropping the dyadic restriction. Retain the literal aliquot operation: u positive, a=u+1,b=u²,z=a+s(b), where s(n)=sigma(n)-n. The two square contacts are
```
a+z = sigma(u²)-u²+2u+2,
b+z = sigma(u²)+u+1.
```
For dyadic u the sum sigma(u²)=2u²-1, giving z=u(u+1), and the corpus's uniqueness proof for u=4. The displayed infinite Pell family z=u(u+1) is an exact square-sum family, but it retains the aliquot equation only if sigma(u²)=2u²-1: an almost-perfect-square condition that cannot be silently assumed for nondyadic u.

There are extra elementary screens on genuine contacts. For any integer square u², sigma(u²) is odd, so z=u+1+sigma(u²)-u² is even. If u odd: a+z is even square, b+z odd square, their difference u²-u-1≡1 mod4 forces u≡3 mod4. If u even the parities reverse and the difference ≡3 mod4 forces u≡0 mod4. Thus u=1,2 mod4 are impossible. If u is prime p, then s(u²)=1+p, z=2p+2 and b+z=(p+1)²+1, never square. More generally if u=p^e for an odd prime, reducing the two equations mod p requires both 2 and 3 squares mod p (p=3 is excluded since 2 nonresidue). Hence p≡±1 mod24; combined with u≡3 mod4 requires p≡23 mod24 and e odd. These are necessary conditions, not a complete prime-power exclusion.

**Exact finite audit.** Compute sigma(u²) multiplicatively, using a smallest-prime-factor sieve for 1<=u<=1,000,000. For every u form the two displayed nonnegative integers and test exact integer square roots. Only u=4 gives both squares; 124 values pass the first square test. All computed quantities fit exact JavaScript integer arithmetic (the elementary divisor-sum bound sigma(u²)<=u²(1+log(u²)) keeps them below 2^53). A reproducible audit loops over the prime factors of u, multiplying 1+p+...+p^(2e), then checks both floor square roots by integer squaring. The finite audit and prime-power test sharpen the literal aliquot problem without claiming a global uniqueness proof. The Pell surrogate at u=144 certainly gives a geometric mediator, but the aliquot equality is an independent condition.
