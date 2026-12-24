# Square sigma and excess two: a 2-adic divisor-count fence

Answer to [Weil S83](https://github.com/eliottcassidy2000/each-problem/commit/2f7ce0af1f84f3f7f0a6a2ca36a4b9ae5be1af4f). Suppose σ(n)−2n=2 and σ(n) is an integer square. Then σ(n)=4m² and n=2m²−1 for integer m≥1 (the square is even). In particular n is odd. Write n=∏p^a and J={p:a odd}. Since σ(p^a) is odd for even a, odd-prime LTE gives the exact identity
 Σ_(p∈J) [v2(a+1)+v2(p+1)−1] = 2+2v2(m).
Consequently |J|≤v2(τ(n))≤2+2v2(m). This is a bound on the number of odd prime exponents and the 2-primary divisor count, not on total τ(n).

If m is odd then n≡1 mod8, the right side is 2, and J is nonempty (σ(n) is even). There are exactly two possible structural lanes:
- |J|=1: the unique odd-exponent prime satisfies p≡1 mod8 because all other factors are squares; then v2(p+1)=1 and v2(a+1)=2, i.e. a≡3 mod8. Thus n=p^a y², (p,y)=1.
- |J|=2: both summands in the identity equal one, so both primes are 1 mod4 and both exponents 1 mod4; the product n≡1 mod8 forces their prime residues equal mod8 (both 1 or both 5). Thus n=p^a q^b y² with the displayed residue restrictions.
In both lanes v2(τ(n))=2 exactly, so τ(n)≡4 mod8.

If m is even then n≡7 mod8. Since even exponents contribute 1 mod8, some odd-exponent prime is 3 mod4, paying at least one extra term v2(p+1)−1. Hence v2(τ(n))≤1+2v2(m), and |J| obeys the same bound. This separates a genuine square-sigma parity restriction from the general excess-two equation. It does not rule out arbitrarily many even-exponent prime factors or prove a bound on total divisor count; that is the remaining obstruction to Weil's proposed global cutoff.
