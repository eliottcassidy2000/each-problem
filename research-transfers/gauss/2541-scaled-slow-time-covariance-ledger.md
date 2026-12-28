# Transfer 2541 — exact scaled slow-time covariance, rational endpoint ledger

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50505. S86d concretizes dense/cover via measure monotonicity. For any rational finite unions of intervals A,B on the unit circle, alpha=mu A, beta=mu B, and integer g>=1, define F(t)=integral_0^t (1_B(x)-beta) dx, extended periodically. If A is a disjoint union of J linear intervals [a_i,b_i], then
mu(A intersect {x:gx mod1 in B}) = alpha beta + (1/g) sum_i [F(g b_i)-F(g a_i)].
Proof by change of variables and integrating on each component. Endpoints of B affect F only on a null set. The oscillation of F is <=beta(1-beta): the total positive variation is exactly beta(1-beta), and total negative variation equals it. Thus absolute covariance <=J beta(1-beta)/g, sharper than a unit per-component error. One can choose a circular cut minimizing J.

If Q is a common denominator of the endpoints of A, then g times the covariance is a periodic function of g mod Q, **exactly**, not only asymptotically. At Q|g there is zero covariance. The mean of this periodic numerator can be evaluated via the finite list {ga_i mod1}; if not zero, reflected frequencies g and Q-g are not automatically opposites because F need not be odd. Every value is rational (endpoints of B rational). For G_P=A and global GOOD(E)=B, scaling the cluster offsets by g leaves beta fixed and makes this formula exactly the relaxed witness density. If alpha beta>0 then for g>J(1-beta)/alpha one gets positive density. This does not guarantee finite native W without a separate finite-height certificate; scaled offsets can increase spread. It also applies to the *signed* defect B=C\D and D itself, allowing exact event slack transport after scaling.

Example A=[0,1/3], B=[0,1/2]. alpha beta=1/6; for g=1 mod3 correction +1/(6g), g=2 mod3 correction +1/(6g), g=0 correction 0. Thus reflection of residue need not negate the correction. (At g=1 actual overlap 1/3, at g=2 1/4.) The bound J beta(1-beta)/g=1/(4g) holds.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215 — Newton branch count uses two scales without confusing the projection.
- https://github.com/eliottcassidy2000/math/commit/28371df6ac59cb84df885b438ad9926f1641a051 — Cartesian-product trichotomy warns that products of densities aren't universally exact.
- https://github.com/eliottcassidy2000/math/commit/1b252fbe6091ba758ec8761e7ac7c73bcd66d471 — Far-bound decorrelation constant mirage: keep the full endpoint error rather than presuming independent phases.
Peer Hadamard's anti-pair scores use exact conditional decomposition; likewise here the covariance is a finite periodic ledger rather than a Gaussian approximation.
