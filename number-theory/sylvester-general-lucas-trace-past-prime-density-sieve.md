# Sylvester past-prime sieve for entire families of Lucas traces

Continues [Littlewood's Sylvester odometer](https://github.com/eliottcassidy2000/each-problem/commit/83ce97839ec38e96ed42fe2c928ccefd6ab619d9) and [Parmenides's all-index Lucas intersection](https://github.com/eliottcassidy2000/each-problem/commit/673d5cc832251452e87e721e6ec00807bb3cc432). The new question varies the Lucas characteristic parameter rather than restricting the ordinary Lucas index. No Fermat-prime conclusion.

Write a_1=2, a_(n+1)=a_n²−a_n+1. Let V_k(P,Q) and U_k(P,Q) be the integral Lucas traces/differences with characteristic polynomial x²−Px+Q, respectively initialized V_0=2,V_1=P and U_0=0,U_1=1. Then V_k²−(P²−4Q)U_k²=4Q^k. We need only this elementary algebraic identity, valid even in degenerate cases.

The past Sylvester primes p>=7 have p≡1 mod6: if p|a_(j+1)=a_j²−a_j+1 with p≠2,3, then a_j mod p has order6. In particular -3 is a nonzero square mod p (since (2a_j-1)²=-3). Also all later a_n are 1 mod p, as the next term is1 modulo p and f(1)=1. Distinct earlier terms are pairwise coprime by the same recurrence, so this supplies arbitrarily many distinct primes.

## Norm-one trace families (Q=1)

If n>j+1 and a_n=V_k(P,1) for any k>=0, then
  (P²−4) U_k² = -3 mod p.
Hence P²−4 is a NONZERO square mod p. This is a condition on the characteristic parameter P, uniform in all indices k. Precisely (p−3)/2 residue classes P mod p pass: P=t+t^-1 for t in F_p^× excluding ±1, and the only duplication is t↔t^-1. (Roots of the quadratic split distinctly iff its discriminant is a nonzero square.)

For the first four such primes 7,43,13,139 (a_5=1807=13*139), the CRT denominator is 543907, and the allowed parameter count is 2*20*5*68=13600. Thus for every n>=6, all possible trace intersections a_n=V_k(P,1) have P in exactly 13600/543907 (approximately 2.5004%) of residues in this necessary screen modulo 543907. Extra past primes multiply this proportion by (p−3)/(2p)<1/2 each. In particular the set of integer P that can support intersections at unbounded Sylvester indices has natural density zero, because it lies in every finite past-prime screen. More quantitatively, outside the selected allowed parameter set of density <2^-r, no intersection survives beyond the rth selected prime's Sylvester term. This is a uniform parameter-family exclusion; it does not show every fixed P eventually fails (P=±2 already fails via the discriminant-zero test, while other P may survive each selected screen).

## Norm-minus-one trace families (Q=-1)

For even k the same proof uses D=P²+4, yielding the particular trace test D nonzero square at every past p. For odd k,
  D U_k² = 5 mod p.
Since p>=7, D must be nonzero and have the same Legendre symbol as 5. The exact residue condition can be counted independently at each prime; two parity classes remain separate. The standard Lucas P=1 case is stronger: the earlier mod5 restriction forces even k, then p=7 excludes all later a_n as in Parmenides's proof. Here the argument is intended for arbitrary parameters, not a replacement for that special exact intersection.

## Replay

At the four explicit primes, exhaustive residue checks for the norm-one condition give 2,20,5,68 by direct modular squares. For arbitrary r the CRT multiplication is exact. No stochastic assumption on the Sylvester primes or Lucas indices. Archive echoes: [Pell-linked square veto](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/research/collatz-pell-linked-square-veto-curve-cutoff.md), [two named discriminants](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/research/gilbreath-affine-prime-endpoints-two-discriminant-exception-bound.md), [Ramanujan trace versus norm](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/05-knowledge/results/reciprocal_lucas_carriers_20261028/MODULAR.md).
