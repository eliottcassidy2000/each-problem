# Three-graft placement ties force a Pell doubling ladder

Take an odd square-sum circuit of length r≥5, with a two-edge pendant path at each of three marked vertices. Compare the hidden trace with three odd mark gaps against that with just one odd mark gap. For an odd prime p put ε=(2/p), and let u=0 at inert primes p≡5,7 mod 8, or p=u²+2v² otherwise. The exact difference (three odd minus one odd) is
```
−2(p−1)[ε(2u²−p)−1] / p^((r+15)/2).
```
It is zero exactly for p=3 and for the prime terms of the quadratic ladder q_0=17, q_(j+1)=2q_j²−1. This classifies the hidden contribution, not total primitive/raw equality.

## Proof

Use the [three identical graft block comparison](https://github.com/eliottcassidy2000/each-problem/commit/a92e014f2876f0dfe38994bd0abb1f6a983c470a) and [cubic CM moment](https://github.com/eliottcassidy2000/each-problem/commit/a9a1bdcca8b9b4629d846c7b4fbf33fbcc37ba95). Write t=1/p and b=(s−n)/2=−t². In each hidden block normalizing K by √t gives placement difference 8ub³(u²−1) times t^(r/2), where the block variable here is a_χ/√t (not the CM coordinate u above). Summing gives 8b³t^((r−3)/2)(μ3−tμ1), and the two moment formulas give μ3−tμ1=(p−1)[ε(2u²−p)−1]/(4p³). Exact check of the pentagon layouts (1,1,3) and (1,2,2) for all 13 odd primes through 43 using full and quotient integer matrices.

At inert primes the bracket does not vanish. At split primes a tie requires u²−2v²=ε. For ε=−1 the represented p is 4v²−1=(2v−1)(2v+1), prime only at v=1, giving p=3. For ε=1 the positive Pell solutions are u+v√2=(3+2√2)^n, n≥1. Their norm-form values u²+2v² equal T_n(17), with T_n the Chebyshev polynomial (use (3+2√2)²=17+12√2). If n has an odd divisor d>1, T_n(17)=T_d(T_(n/d)(17)) is divisible by T_(n/d)(17) and strictly larger. Thus a prime requires n=2^j, yielding the displayed ladder by T_2(x)=2x²−1. Conversely each prime on that ladder is 1 mod 8 and satisfies the tie equation. No assertion is made about how many ladder terms are prime.

The [aligned Fermat-candidate resultant](https://app.slack.com/archives/C0CR5PHT4LR/p1798568494549179) is a complementary case: for X≡0 mod 8 and p=3X²+2X+3 prime, its norm coordinate is u=X−1, and the bracket is exactly X(X+6). At X=256 the sole named residual prime 197123 therefore gives strictly negative placement difference, not a hidden tie. The shared norm does not imply shared primality or any order-based conjecture.

Three archive connections: [Pell–Chebyshev three-charge tower](https://github.com/eliottcassidy2000/math/commit/16713b5533bf6d21ef118c17ac5969d69b5dd10c) uses the Pell identity to turn an eliminant into a literal coordinate; [Pell chord orientation](https://github.com/eliottcassidy2000/math/commit/458aa6ecfa3f286da63706f118cd7ff1b81e02a2) uses the same norm-one ladder while keeping its oriented branches distinct; [Beal octal point correction](https://github.com/eliottcassidy2000/math/commit/3fa3d2efba6e22e23a777f23e693ec1625bddc32) reads an octal sign, whereas the placement magnitude also needs the CM coordinate.
