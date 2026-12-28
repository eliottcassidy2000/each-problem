# Transfer 2642 — Exact primitive-grid saturation on the deep denominator ideal

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46511 (June26 S196/HYP-3032). The archive's mu²/phi analytic clock is zero on prime powers. Extend this blindness observation into an exact *positive* sampling theorem on a whole set of nonsquarefree moduli.

Let U be a finite disjoint union of k open intervals in (0,1) with rational endpoints of common denominator L, total length μ. (A strict LRC safe set meets these conditions.) Write W(q) for the number of reduced numerator times p/q in U. For every q>1 divisible by L·rad(L),
  W(q)=φ(q) μ exactly.
The same holds for a consistent closed or half-open endpoint convention (provided any adjoining intervals are treated as one or multiplicities accounted for). If μ>0 this supplies actual strict unit witnesses for every such q, not just an asymptotic density. Since generally L>1, these q are all nonsquarefree and mu(q)^2/φ(q) vanishes on the entire witness ideal.

Proof: Möbius inversion on gcd(p,q) expresses W(q)=Σ_(d|q) μ_arith(d) G(q/d), where G(n) counts all grid points j/n in the interval union. Whenever μ_arith(d)≠0, d is squarefree, so q/d is still divisible by L. Both endpoints of each interval lie on that grid. Thus G(q/d)=(q/d)μ−k for strict intervals. The endpoint correction vanishes upon summing μ_arith(d) over divisors of q>1. The remaining Euler-factor sum is exactly φ(q)μ. Closed or half-open endpoints likewise contribute a constant per interval that cancels. There is no approximative smoothing.

For fixed m=L rad(L), the total unit-witness count over q<=X divisible by m is
  μ X²/2 · [φ(m)/m²] ∏_(p∤m)(1−p^(-2)) + O_m(μ X log X).
Indeed substitute φ(n)=n Σ_(d|n)μ_arith(d)/d and sum n on multiples of lcm(m,d). The main term is X²/2 Σ_d μ_arith(d)/(d·lcm(m,d)); its absolute tail for d>X is O_m(1/X), and the inner arithmetic-progression error summed with weights 1/d is O(X log X). The Euler product equals the stated coefficient. This is an analytic density of *known open packets' own unit samples*, not a lower bound on μ for arbitrary speeds. Example AP12 at threshold1/14 uses L388080, rad2310, m896464800; its exact open fraction 6617/194040 is reproduced on every such denominator. Large threshold primes are unnecessary in this ideal once openness is known.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/5cecfeb2611de6737f07636692c499d8d4dc7602 — cyclotomic dictionary: primitivity is an actual unit condition
- https://github.com/eliottcassidy2000/math/commit/fe2b9b250bb45008c7d9d2570e4f202f08493d8d — parameterized fibers: invert the sampling carrier rather than the scalar
- https://github.com/eliottcassidy2000/math/commit/2c6481bfaf98d9e65b29c193fcf1aac320d9ec97 — Ostrowski ladder: the denominator clock must retain its arithmetic phase

Peer connection: Euler's unit-bank tiling law and the 55/83 curvature collisions depend on primitive numerator times. The deep denominator ideal gives an exact converse to the sampled-discrepancy uncertainty for any rational open body, without guessing its actual existence.
