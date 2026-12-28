# The discriminant −23 root-count code over arbitrary moduli

Let f(X)=X³−X−1. For each positive modulus M, the number of roots of f modulo M admits an exact factor-by-factor code:
- a prime p!=23 represented by the principal quadratic form x²+xy+6y² contributes 3 roots at every power p^a;
- an unramified prime inert in Q(sqrt(−23)) contributes 1 root at every power;
- an unramified split prime in either nonprincipal ideal class contributes 0 roots at every power;
- 23 itself contributes 2 roots at power 1, and 1 at every higher power.
Multiply the factors over prime powers. In particular every nonempty root set has size 3^r or 2·3^r, with a literal independent trit for each principal prime and a single exceptional binary bit precisely when v23(M)=1.

## Justification of the class-field carrier
The cubic is irreducible over Q by the rational root test and has discriminant −23. Its Galois closure E has group S3 and quadratic subfield K=Q(sqrt(−23)). The squarefree polynomial discriminant is the cubic field discriminant. At 23 the only inertia type is a transposition: ramification is tame and the discriminant exponent in the cubic field is one. Elsewhere inertia is trivial. Thus E/K is cyclic cubic and unramified at all finite primes (and K has no real place). The three reduced forms of discriminant −23 are (1,1,6),(2,1,3),(2,−1,3), by reduction |b|<=a<=c and a<=sqrt(23/3). Hence K has class number 3 and E is its Hilbert class field.

For unramified p, Frobenius in S3 is identity for principal split primes by the class-field Artin isomorphism, a 3-cycle for nonprincipal split primes, and a transposition for inert primes. The number of fixed roots is respectively 3,0,1. All such roots are simple since p!=23 and Hensel lifts uniquely. This identifies the actual modular readout with the three class-group sectors, not merely a common occurrence of the number 3. At 23 the roots are 3 and 10; f(3)=23 and f'(3)=26 is a unit, while f(10)=989=23·43 and f'(10)=299=23·13. The latter cannot lift even to 23², since every lift preserves f(10) modulo 23². Finally CRT multiplies counts.

## Coding consequence
Once the factorization of M and the local root allocations are fixed, the exact solution set is a Cartesian product of ternary registers, plus at most one binary register. Any fixed noiseless binary identification bank needs ceil(log₂ |roots|) bits and this many suffice if arbitrary subset queries are permitted. The two nonprincipal classes are inverse to each other and both suppress the whole local register, so root count alone cannot distinguish their named signs.

The imaginary quadratic form composition and the real Banach contraction x↦(1+x)^(1/3) concern the same cubic field, but the contraction is not a computational primality test. No conjectural statement about class groups or Collatz is being inferred.
