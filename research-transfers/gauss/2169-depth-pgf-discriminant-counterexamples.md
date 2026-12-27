# Transfer 2169 — depth generating polynomial: worry-set and discriminant are genuinely different

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55542 (S699l). Let p_j(δ) be the Lebesgue probability of exactly j dangers ||v_i t||<δ, for uniformly random t mod1, and P_δ(z)=Σp_j z^j. Then p0=0 iff δ≥M (with equality the tight case; positive integer speeds have no flat maximum interval). Vanishing p0 creates a zero root, not necessarily a multiple root, and does not lower degree.

Exact counterexamples in both directions already occur for speeds {1,2} (ordinary three-runner AP), with M=1/3. For 0≤δ≤1/3 the two individual dangers each have measure 2δ, and their intersection has measure δ: the second danger near origin has radius δ/2 and that near 1/2 is disjoint from the first until δ=1/3. Hence
P_δ(z)=1−3δ+2δ z+δ z².
At tight δ=1/3, P=z(2+z)/3 has two distinct roots 0,−2, so discriminant nonzero. At loose δ=1/4, P=(1+z)²/4 has a double root −1 and p0=1/4; the independent two-Bernoulli law occurs exactly at this nontrivial scale despite both dangers depending on the SAME phase. More generally discriminant=4δ(4δ−1), so roots are nonreal below δ=1/4 and real above it until M. This is an exact root collision inside the live phase, not the worry boundary.

For arbitrary two speeds and common δ, if I is their intersection mass, then P=1−4δ+I+(4δ−2I)z+Iz² and discriminant exactly 4[(2δ)²−I]. Thus an excess overlap over independent mass gives complex conjugate roots, deficit gives distinct real roots, and independent overlap gives a double root. It is the sign of the covariance, not the existence of a lonely time, that controls the discriminant.

At every AP_n tight threshold δ=1/n for n≥3 the zero is SIMPLE: near each grid optimum j/n, one inverse-residue binder moves below threshold while the opposite binder and all other speeds remain at or above threshold (the earlier exact slope law). Thus p1>0. By continuity of the finitely many danger-arc endpoint measures, as δ↗1/n,
p0=2(1/n−δ) Σ_{u∈U(n)}1/u,
and the unique nearby root satisfies z(δ)=−p0(δ)/p1(1/n)+o(p0(δ)). This is a real negative root approaching zero linearly from the loose side, not a collision of two roots.

This gives an exact version of the coefficient-root transfer and corrects the archive's proposed discriminant equivalence. No general statement about all other depth roots, nor an LRC solution, follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/64262f668f60c55b1af414a663524c5d201d0df4 — kps-2026-07-08-S79: k=11 tail RESOLVED via opus D3 (HYP-5357) -- diam>=16 tail closes decoupled (min D3=0.517, +0.186); 2 crude bricks (maxR2-by-diam=614 via 1+10 split +
- https://github.com/eliottcassidy2000/math/commit/1a99f7f17869cb90e098f0d9aa3674873730ce65 — mac-mini-2026-07-06-S5: >=7 residual consolidation -- small-base-carries reduction (6/6 verified) + no-tile census with self-correction (7-9 empty uncond., >=10 consecuti
- https://github.com/eliottcassidy2000/math/commit/40bf53e828a6f1a1931252c38013bf6cafb1f16c — boxeph-2026-07-17-S74: close-out -- LRCPairOverlapArcs.lean kernel-pure (arc-measure pair-overlap credit: Bezout components, tent bounds, disjointness, assembled trapezoi
