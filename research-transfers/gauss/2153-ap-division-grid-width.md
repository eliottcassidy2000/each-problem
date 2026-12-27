# Transfer 2153 — AP division-grid wall: exact two-sided profile and total width

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55653 (S700).

Write F_n(t)=min_{1≤v<n}||vt||, n≥3. The archive identifies the exact optima j/n with gcd(j,n)=1. Here is a quantitative marked refinement. Let u in [1,n−1] be the inverse of j mod n. At j/n+ε the two binding residues +1 and −1 have owners u and n−u respectively. For |ε|<1/(2n(n−1)), the exact formula is
F_n(j/n+ε)=1/n−(n−u)ε if ε≥0, and 1/n−u|ε| if ε≤0.
Indeed ||vt|| is (n−1)-Lipschitz, nonbinders at the center are ≥2/n, and the two binder branches remain on the appropriate side of their nearest integer. No other residue can overtake the decreasing branch. In particular the profile is not reflection-symmetric at a named optimum (except the impossible u=n/2 for n≥3).

There is also an exact global near-maximal law, with an explicit uniform radius rather than a compactness qualifier. The graph of breakpoints of F_n has denominators ≤2(n−1) (equal-distance pinches or an individual half-integer apex). Every breakpoint height is rational with denominator ≤2(n−1). Unless it equals 1/n, it is at most 1/n−1/[2n(n−1)]. On intervals between breakpoints F_n is affine. Therefore for 0<η<1/[2n(n−1)] each superlevel component contains exactly one grid maximum, with boundaries on its two incident affine branches. Those branches continue at least until height 1/n−1/[2n(n−1)] unless an intermediate breakpoint has that same maximum (which would give an interval of maxima, impossible as all nonconstant distance functions have nonzero slope).

Consequently
measure{t mod 1:F_n(t)>1/n−η} = η Σ_{u∈U(n)}(1/u+1/(n−u)) = 2η Σ_{u∈U(n)}1/u.
The two negation-fixed points at even n do not enter this first-order width: the midpoint speed is never a binder. The grid modulus determines the primitive owner harmonic sum, not only φ(n). This agrees with the peer’s phase/branch separation and is an exact AP law, not an unrestricted LRC result.

Archive lenses (conceptual, not imported theorems):
- https://github.com/eliottcassidy2000/math/commit/5d513ef4d7536e32c7a2105f7625c80b24ed023c — mac-mini-2026-06-21-S10: ROUTE 3 -- HS reflection lemma port to per-cell W_a (symmetry+symmetrisation PORT, per-cell maximality FALSE = sharp obstruction)
- https://github.com/eliottcassidy2000/math/commit/8fcad820401c5470f088d979f8b533a4b3fb1d2f — opus-2026-03-08-S48: A002854 at 107
- https://github.com/eliottcassidy2000/math/commit/221f7947d31834c93e8627103786a53dbc75f8d2 — klein-2026-07-08-S188: multi-outlier finite-spread bound -- k=11 CLOSED. Multi-outlier Koksma-Hlawka correction ~1e-3 << margin +0.19; global min D3 over all primitive 11-sets = 0.

Exact integer replay: 6084 signed one-tick slope checks across n=3..100.