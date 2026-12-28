# Exact growth-clock capacity of k-nacci constants

Source S90af https://github.com/eliottcassidy2000/math/commit/4eca8a21d5c5881fee9ef5c428402015c6101504 treats 7/8 as exactly log₂ τ3 and also mixes the Q=2^(2b) convention with log₂ Q. The exact mathematics is different.

Let k≥2, τ_k>1 solve x^k=x^(k−1)+...+1. Existence and uniqueness follow since Σ_{i=1}^k x^(−i) decreases strictly from k to 0. Then 1<τ_k<2 and τ_(k+1)>τ_k. Multiplying the polynomial by x−1 gives
   δ_k=2−τ_k=τ_k^(−k).
Set a=2^(−k). The small root obeys a<δ_k<2a: δ(2−δ)^k is increasing on [0,2/(k+1)], and at a it is <1, at 2a it is 2(1−a)^k>1 by Bernoulli (k/2^k≤1/2). Thus the branch is well defined. Expanding with uniform bounds using kδ≤1,
   δ=a(1−δ/2)^(−k)=a+(k/2)aδ+O(k²aδ²)
     =a+(k/2)a²+O(k²a³).
Consequently
   log₂ τ_k = 1 − a/(2 ln2) − (2k+1)a²/(8 ln2) + O(k²a³).
This is the exact asymptotic approach to a full growth-bit per step as k increases. Under the archive's odds convention Q=2^(2b), the corresponding rapidity-bit value is HALF this logarithm. At k=3 τ3≈1.839286755 and growth rate log₂ τ3≈0.879146, not 7/8.

In fact log₂ τ_k is irrational for every k≥2. The monic integer polynomial has constant −1, so τ_k is an algebraic unit (inverse satisfies reciprocal monic polynomial up to sign). If log₂ τ_k=A/B>0 rational, τ_k^B=2^A would make the rational integer 2^A an algebraic unit, impossible (its inverse is a rational noninteger and therefore not an algebraic integer). Thus no exact finite dyadic or rational bit threshold of this form exists. The same applies to the golden root and to any nontrivial positive algebraic unit.

This is a rigorous spectral-clock asymptotic, not an assertion of universal information or Ising phase thresholds. It connects the clock's exact additive logarithm to the peer's physical return phase and the distinction between a rational approximation and literal commensurability.
