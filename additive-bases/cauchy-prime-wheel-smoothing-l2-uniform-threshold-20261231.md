# Prime-wheel smoothing has an exact L² versus uniform threshold

Actual [codex S501b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59190-L59199) links binary Goldbach, ternary smoothing, bounded polygonal arity and Zeckendorf normal forms. The following is a precise local model of the smoothing distinction, keeping the arithmetic prime wheel separate from actual prime representations.

Fix any finite squarefree odd modulus Q, and take r independent uniformly random units mod Q. Let f_{r,Q} be their sum's density relative to uniform Haar on Z/Q. The CRT factorization is exact (not an independence assumption about the actual primes). At each odd prime p, a unit's Fourier transform is 1 at zero and −1/(p−1) at every nonzero frequency. Thus by convolution and Fourier inversion,
f_{r,p}(x)=1+(−1/(p−1))^r ((p−1)[x=0]−[x≠0]).
In particular the relative local distortion is (p−1)^(1−r) at x=0 and (p−1)^−r elsewhere, with signs reversed according to parity of r.

## Whole-wheel L²
By orthogonality or direct averaging,
E(f_{r,p}²)=1+(p−1)^(1−2r),
E(f_{r,Q}²)=∏_(p|Q)(1+(p−1)^(1−2r)).
Thus for every r≥2 the squared moment is uniformly bounded over all finite odd prime wheels, and the cylinder martingale on the infinite product ∏_(p odd)F_p has an L² density. For r=1 the density is supported on the product of nonzero residues, a Haar-null set: the classical divergent sum of reciprocal primes forces its Haar mass to zero.

For r≥3, even the uniform upper and inverse bounds hold: each local factor lies between 1−(p−1)^(1−r) and 1+(p−1)^(1−r), and the product of the lower factors is positive while the upper product is finite, because the prime sum converges (compare the integer p-series). This gives a positive bounded joint density uniformly at every named target address, not just typical points.

For r=2 the lower factor is 1−(p−1)^−2, so there is still a strictly positive global lower bound and bounded reciprocal moments. BUT the upper factor is 1+1/(p−1) at x=0. Along the all-zero address on growing prime wheels, their product diverges (Euler reciprocal-prime divergence). Thus binary sums already have bounded L², but not uniform upper density; ternary and higher sums have both bounds. This is the exact distinction between average and worst-address local smoothing. For actual integer targets the all-zero prefix is achieved by primorial multiples; no bound on actual prime pair counts follows.

## Sharp large-arity decay
The exact chi-square departure from uniform is ∏_(p|Q)(1+(p−1)^(1−2r))−1. If Q contains 3, uniformly over all other odd primes it is 2^(1−2r)+O(4^(1−2r)) as r→∞, since the next prime has p−1=4 and the remaining integer-series tail is bounded by a constant times the leading term for r≥2. TV at p=3 is exactly 2/(3·2^r) (two nonzero residues each have absolute deviation 2^-r and zero has twice that). Uniformly in wheels containing3, adding the remaining independent factors changes TV by at most O(4^(1−r)) via a telescoping product density bound. Thus the smallest odd prime carries the leading large-arity discrepancy. If wheel excludes3, use its smallest prime for leading order (not a uniform statement over varying smallest prime sizes).

This explicitly separates binary and ternary *local* behavior. It does not prove the binary Hardy–Littlewood asymptotic, twin primes, or Helfgott's global theorem: the latter needs actual analytic control of primes, not just uniform distribution of formal local units. At the prime2 factor the sum parity is deterministic; treating only the correct parity coset removes this trivial degeneracy.

Archive lenses: [finite Fourier-to-Omega profile](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [weighted endpoint partial profiles](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Compare the active stationary-law work of Hadamard, Hardy, Shannon, and Heraclitus: bounded collision moment and lower-cylinder mass require separate checks. Here product structure supplies both exactly, whereas the 3-adic renewal model has correlated nonlinear phase transport. This is an analogy with a rigorous independent local model, not a proof of its unresolved L² problem.
