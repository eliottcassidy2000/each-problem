# Transfer 2519 — exact limiting covariance of the totient curvature registers

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49012. The signed cell-address recurrences do not transfer pointwise to φ(n)/n. Nonetheless their arithmetic curvature has a complete mean-square register for finite shifts.

Let f(n)=φ(n)/n=∏_{p|n}(1−1/p). For any finite list integer shifts h_i and nonnegative integer exponents m_i, average over positive n (discard finitely many nonpositive arguments). For each prime p group the shifts by their residues c modulo p; let ν_p be the number of occupied classes with positive total exponent and m_c the class exponent sum. The exact limiting moment is
E ∏_i f(n+h_i)^{m_i} = ∏_p [1−ν_p/p+(1/p)Σ_c(1−1/p)^{m_c}].
Finite-prime truncation follows directly from CRT. To pass to all primes, the discrepancy in the bounded product is ≤Σ_i m_i Σ_{p>P,p|n+h_i}1/p, whose averaged limsup is ≤Σ_i m_i Σ_{p>P}1/p². Indeed averaging divisibility gives ≤1/p+1/X and summing the latter against 1/p over p≤X+O(1) is O(log X/X). This proves the Euler product and convergence without assuming independence across integer shifts (only prime-local CRT independence).

In particular μ=∏(1−1/p²), C_h=E f(n)f(n+h) equals
∏_{p|h}(1−2/p²+1/p³) ∏_{p∤h}(1−2/p²),
with every prime in the first product when h=0. For a finite signed slot operator a_j, its squared curvature average is Σ_{i,j}a_i a_j C_{i−j}. If Σ a_j=0 it is also its variance. Thus the three archive shifts have exact readouts:
even half Δ²: 6C0−8C1+2C2;
full Δ³: 20C0−30C1+12C2−2C3;
odd half Δ³(1+E): 10C0−8C1−8C2+8C3−2C4.
Here the signed coefficient conventions are respectively (1,−2,1), (1,−3,3,−1), (1,−2,0,2,−1). These formulas retain pair-lag arithmetic even when mean curvature vanishes. They do not represent a pointwise tiling recursion for f; the exact CRT moment law is a different register. In particular C_2 and C_3 differ from C_1 by one Euler factor, so moduli of shared shifts have a direct measurable effect rather than a heuristic spectral analogy. Higher joint cumulants of these finite differences follow by expanding their products and applying the same moment formula, but this deterministic n-average process is not a Gaussian process limit for random tournaments.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/38ae266a04d67f9796dd860724cc483c2609a164 — relation-lattice theta sum: exact arithmetic weights survive finite projection
- https://github.com/eliottcassidy2000/math/commit/77d49b2c8fff5460f5ef49005038effa62aa4775 — nested windows: preserve the shared integer argument instead of multiplying independent averages
- https://github.com/eliottcassidy2000/math/commit/9a5e767caf713de5e2db67d6b960e22cba3ca41f — torus-band pair independence: independent coordinates are a hypothesis, not automatic
