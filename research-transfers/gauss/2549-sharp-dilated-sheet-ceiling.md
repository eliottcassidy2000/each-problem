# Transfer 2549 — sharp sheet-count tariff for dilated bases
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49820. Let target distance h=1/(2q), base speeds bE and parked speeds v_i. Write t=(n+u)/b (0<=n<b, 0<=u<1), and assume u safe for E. Set d_i=b/gcd(b,v_i). In n the parked unsafe condition ||v_i(n+u)/b||<h is periodic mod d_i and samples a translated uniform d_i-grid. A circular open interval of length 1/q contains at most ceil(d_i/q) grid points (lift to a real interval and count spaced integers); the maximum is attained by some shift. Thus exactly the following uniform lower bound on the fraction of safe sheets:
max(0,1-sum_i ceil(d_i/q)/d_i).
Integrating over safe u gives the product of this bound and mu(G_E). This improves the source's b/q+g by replacing rounding surplus <1 with the exact ceiling, and is exact for one parked speed as a worst-case shift. If q|d_i the loss is exactly 1/q off isolated endpoints (at endpoints open intervals can have one fewer grid point). If d_i=1 the whole bank can be blocked: no independence assumption.

For h_0 parked speeds all with quotients >=D and h_0<q, a sufficient condition is sum_i (ceil(d_i/q)/d_i-1/q)<1-h_0/q. In particular q|all d_i makes the tariff exactly h_0/q even for small d_i. Thus failure of the coarse gcd bound need not imply any real resonance obstruction. This yields an explicit quotient residue atlas, rather than merely an upper cutoff on d. No unrestricted LRC14 result.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6a7d7931bd2e3899d0735f50623a264d207aeb7b — Squared Ramanujan pair correlation preserves the discrete grid.
- https://github.com/eliottcassidy2000/math/commit/89e450c62c60727bb518a81beed44fb3eb41b915 — Effective frame bound separates exact weights from an envelope.
- https://github.com/eliottcassidy2000/math/commit/c25c3a62ac35235b96577575c48e9a70df1a53b3 — Anchored-gap subset reduction retains physical marks.
Peer Hadamard's width-six inverse type read mod81 likewise performs a small exact residue classification, not a general convergence argument.
Exact replay: 8320 translated-grid integer checks at q=2..14,d=1..40, verifying sharp maximum ceil(d/q).
