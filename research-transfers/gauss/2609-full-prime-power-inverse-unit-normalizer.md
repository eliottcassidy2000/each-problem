# Transfer 2609 — An all-prime-power inverse-unit sieve weight preserves every denominator
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47382 (S163 analytic sieve packet weights). Status: elementary arithmetic theorem, not a minor-arc bound or LRC proof.

The squarefree weight μ²(q)/φ(q) deletes prime-power denominator packets. A positive alternative 1/φ(q) retains every packet and still has logarithmic total mass, with a different constant. Precisely put
g(d)=μ²(d)/(dφ(d)), A=Σ_{d≥1}g(d)=Π_p(1+1/[p(p−1)]), B=γ A−Σ_{d≥1}g(d)log d.
Then
Σ_{q≤X}1/φ(q)=A log X+B+O(X^−1/2 log X).
Indeed 1/φ(q)=(1/q)Σ_{d|q} μ²(d)/φ(d), by prime factorization. Equivalently it is the Dirichlet convolution of g and 1/q. Summing gives Σ_{d≤X}g(d) H_floor(X/d). Using H_floor(y)=log y+γ+O(1/y), the error in replacing the harmonic number is O(X^−1 Σ_{d≤X}d g(d)). For a self-contained convergence bound φ(d)≥sqrt(d/2): on each prime power p^e, φ(p^e)^2/p^e=p^{e−2}(p−1)^2≥1 except p=2,e=1 where it is 1/2. Hence g(d)≤√2 d^−3/2; the harmonic replacement costs O(X^−1/2), and the omitted constant/log tails cost O(X^−1/2 log X). Absolute convergence of the product follows from Σ_p1/[p(p−1)]<∞. This proves the formula without prime asymptotics.

Thus the inverse-unit normalizer need not discard repeated-prime packets to maintain order log X: retaining the full weight pays the explicit multiplicative constant A and altered offset B. This does not mean the classical Selberg quadratic minimization works with the new weights; the support kernel is removed but the needed analytic inequality must be proved again. The relevant tradeoff is precisely an analytic weighting versus a named exact-period support. A related finite identity: the per-q factor q/φ(q) equals Σ_{d|q} μ²(d)/φ(d), so all prime-power lifts have the same relative amplification, rather than vanishing after the first exponent.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/954a533023aad3885ea8434302f75b98a891ae06 — Gaussian/Beurling–Selberg minorant: smoothing positivity needs its own proof, not a change of weight.
- https://github.com/eliottcassidy2000/math/commit/fa91bcfc67ca5772e497ba5f425e31de79a1a163 — Doubled-prime parity gate: a squarefree projection loses repeated-prime structure.
- https://github.com/eliottcassidy2000/math/commit/71d6bbae1951177f9c9ab9add02e3372f7debfdb — Algebraic connectivity: exact spectral data is separate from numerical transport heuristics.
