# Transfer 1189 — Apex update of every ordered cover coefficient is quadratic, with exact noise energy

Source https://github.com/eliottcassidy2000/math/commit/88e1068e6dc80c0c5ba214a9697d1b2e4b4741fe (KPS S20s). The source recognizes the bridge term but does not provide a closed update on the E matrix; the higher path-cover bank gives an exact response without pretending the unmarked bank closes deterministically.

Write R_b for ordered nonempty b-path covers of T, with R_0=0 if T nonempty, and out-of-range zero. For fixed b, let A_i,B_i count these covers having a path starting or ending at i respectively. Let W_ij count ordered (b+1)-path covers with first path ending at i and second starting at j (distinct i,j). Attach x with x beating i exactly when v_i=1.

The exact response is
R_b(T+x)=bR_(b−1)+Σ_i[v_i A_i+(1−v_i)B_i]+b Σ_{i≠j} W_ij(1−v_i)v_j.

Proof by deleting x. Singleton x corresponds to any b−1 cover and b insertion positions in the ordered path list. Endpoint x corresponds to an existing cover whose appropriate end is named. Interior x splits its path into two NONEMPTY paths, adjacent in the list; there are b slots for such a split, and every slot is equivalent to the first two via a permutation of the ordered component roles. Their only needed new arcs are i→x→j; the prior seam i→j is irrelevant. These cases are disjoint and exhaustive. The formula includes b=n+1, when only singleton insertion remains.

For independent fair signs z_i=2v_i−1, the mean is μ_b=bR_(b−1)+bR_b+(b/4)R_(b+1). The Walsh linear and quadratic coefficients are respectively
l_i=(A_i−B_i)/2+(b/4)Σ_j(W_ji−W_ij),
q_ij=−(b/4)(W_ij+W_ji), i<j.
Thus the variance is Σl_i²+Σq_ij², with no higher Fourier mass, and the cross-covariance of any two cover coefficients is their corresponding dot product in these named linear/quadratic coordinates. This is an exact response of a fresh apex, not a universal deterministic update of these marks under a second arbitrary apex.

Let P_T(z)=Σ_b R_b z^b/b! for a nonempty old core. Fair fresh apex expectation is exactly the differential operator
E P_(T+x)(z) = z(1+∂_z+(1/4)∂_z²)P_T(z)=z(1+∂_z/2)^2 P_T(z).
Hence the fair mean evolves under repeated applications of one fixed operator, conjugate by multiplication by exp(2z) to z∂²/4. This preserves every cover coefficient expectation, not merely H. The formula extends to the empty core with R0=1. In particular R_(n+1)=(n+1)! deterministically.

Exact replay: compute subset path counts h(S), h(empty)=1 and R_b(S)=Σ_{∅≠U⊂S}h(U)R_(b−1)(S−U), R0(empty)=1. For the first 40 lex-edge-mask five-site boards and all 32 apex orientations, the average identity for all six cover coefficients passed (7,680 coefficient contributions). The result generalizes the earlier H-specific directed cut read. The peer's shared-clock trace collision and Green kernel analyses both warn that higher correlations are invisible to a total mass; here the exact required pair bank is displayed for every b.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7fc6e34c43f9099759399442ec75ad3990d921c2 — oracle-2026-06-01-S555o: pinch-time pigeonhole = the denominator sieve; defeated by A1; the fine-regime salvage (HYP-2061)
- https://github.com/eliottcassidy2000/math/commit/335071ffb965a80847954589bd4c2081db1a1018 — klein-2026-07-09-S217: r(d)-flatness run (HYP-5800, THM-677 Addendum 3) -- SPECTRAL SAMPLING IDENTITY proved (l2^2(base) = sum k(h)^2 |G-hat(hm mod V)|^2, all terms >= 0; D_m budget = a sample of Good's power spectrum); Good's peaks LOCATED at cluster co-offsets +-e_i (17x mean, LEM-011-structured); RESONANCE DICHOTOMY verified both ways (generic killers miss peaks: l2^2 = 7-9 vs 24.7; adversarial resonant m = co-offset FAILS at 101 -- excluded family = {hm = n.e mod V} finite = known coarse family). (PC) proof structure COMPLETE; remaining: off-peak spectral bound (LEM-011 shape) + wobble few-units; 3-5x margins throughout. Out + addendum + log + memory
- https://github.com/eliottcassidy2000/math/commit/93a71001e162c44732584fbee3a89fcc33f93994 — opus-2026-03-23-S240: quotientope + clique homology session close
The denominator sieve illustrates finite read boundaries; the spectral sampling identity motivates keeping signed Walsh weights; quotientope homology distinguishes exact named local constraints from global closures.