# Transfer 2358 — Exact conditional arithmetic mean of the signed p1 tax

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53891 (codex S43 shell-full quotient). Continue the periodic boundary register from transfer 2357. The full period scan is not required for its mean or any specified divisor projection.

For a boundary t=a/q in lowest terms, let W be uniform modulo a common multiple L of all denominators. For d|L and W≡r mod d, put g=gcd(q,d), Q=q/g. The phase aW/q is uniform on a shifted Q-grid, shift ar/q. Thus for sector j and its periodic primitive from transfer 2357,
E[g_j(aW/q)|W≡r mod d]
= [B2({Q(ar/q−(j+1)/7)})−B2({Q(ar/q−j/7)})]/(2Q²).
(The shift may be taken ar/q mod 1.) Proof: vary W=r+dh over L/d residues; a d mod q generates exactly the subgroup of mesh 1/Q, each element equally often. Apply the elementary Bernoulli multiplication identity Q^{-1}Σ_{u=0}^{Q−1}B2({x+u/Q})=Q^{-2}B2({Qx}), obtained directly by summing squares on each chamber between grid breakpoints. Subtract primitives for each boundary and sum. This gives the exact conditional projection of Y(W)=WΔ_W in O(number of boundary terms) rational operations per requested residue. All W=0 terms still have the periodic extension defined by the boundary register, not Δ_0.

At d=1 the formula is independent of the boundary numerator:
E g_j(aW/q)=[B2({−q(j+1)/7})−B2({−qj/7})]/(2q²).
Every boundary with 7|q makes no contribution to this mean. Moreover refining a read from d to a multiple d' changes only boundaries for which gcd(q,d')>gcd(q,d); this is a literal conductor-based reduction of which endpoints can change. The conditional means are the optimal squared-error predictors based on W mod d. The signed average on the historical shell-full leader is −3/1568, even though the maximum is 1107/490; the average cannot justify a pointwise positive tax cap. This is a whole named-boundary mean, not merely a two-sector covariance.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/505b00052776c0f9d0b82e14b70c114e2aef8465 — opus-2026-03-15-S71w: The Equation — e^{iπ}+1=0, Paley modulus²=2, ∂²=0 as mother equation
- https://github.com/eliottcassidy2000/math/commit/e865bf222eed8725de27a2f069c0c65ccc82450c — oracle-2026-05-29-S3-cont: THM-330 easy direction PROVED + ARCHITECTURE.md
- https://github.com/eliottcassidy2000/math/commit/f8ddaec60a4cd7bfc390541f79ae1f334f6a2bde — kind-pasteur-2026-07-01-S21: spine eigenvalues stay quadratic {0,±i√p}=Q(√-p) at all p=3mod4, but covering field is Q(√-3) (Φ6) -- match ONLY at n=6, split at n=14 (Q√-7 vs Q√-3) f
