# The ternary 012 case: a cyclotomic constraint on its numerator triangle

In the [remaining three-block case](https://github.com/eliottcassidy2000/each-problem/commit/3a4844d6470c6eb8f4228c18a89b7fdb7d16edba), let E=2^K>B=3^h, and let N_0,N_1,N_2 be the distinct block numerators in cyclic order. Write N_1−N_0=d u, N_2−N_0=d v with d>0 the gcd of both differences. Put Q=E²+EB+B². Then
```
Q/gcd(Q,d) divides uB+vE.
```
Every prime divisor of Q is 1 mod 3. In fact gcd(Q,EB)=1, Q is nonzero modulo 3, and for any prime p|Q the quotient E/B has exact order three mod p. This gives an immediate exclusion if gcd(Q,d)=1, |u|+|v|≤E, and |u|<E: then |uB+vE|<Q, and its vanishing would imply E|u, so u=0 contrary to distinctness. One can rotate the word and apply the same constraint in each choice of anchor.

In particular **three numerators in arithmetic progression are impossible**, in any cyclic order, with no hypothesis on their common difference: rotate so N_0 is the smallest and write the remaining coefficients u,v as 1,2 in either order. The two factors uB+vE are B+2E or 2B+E. Each is coprime to Q because eliminating the linear factor in the quadratic leaves 3 times a unit square modulo any common prime. Therefore Q|d, while d<EB/4<Q by the raw numerator spread. More generally the same gcd argument shows gcd(Q,uB+vE) divides u²−uv+v², so Q divides d(u²−uv+v²). This gives a second finite exclusion from normalized differences, even when d has primes 1 mod 3.

To verify the initial divisor, the cycle denominator (E−B)Q divides B²N_0+EBN_1+E²N_2. Subtract QN_0, then cancel E modulo Q to get Q|d(uB+vE). For the norm assertion, since u and v are coprime, u is a unit modulo any common divisor of Q and uB+vE; eliminating B from u²Q modulo that divisor gives E²(u²−uv+v²). Since E is also a unit, the assertion follows, including prime powers. It does not settle arbitrary numerators from three genuine parity words.
