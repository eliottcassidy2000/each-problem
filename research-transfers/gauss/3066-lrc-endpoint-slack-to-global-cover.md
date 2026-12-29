# S461/S470: an exact robustness certificate from named endpoint protectors

Source [HYP-1921](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-1921-lrc-two-neighbor-handoff-tournament.md). Let positive integer speeds v_i, V=max v_i, v=min v_i, 0<h<1/2, d_i(t)=||v_i t||, M=max_t min_i d_i(t). Endpoints of open danger intervals d_i<h are the named owner sites e=(j±h)/v_i.

**Theorem.** Strict cover M<h is equivalent to every endpoint having a strict protector d_j(e)<h. If the minimum over all endpoints of the best protector slack is δ=min_e(h−min_j d_j(e))>0, then
M ≤ h−δ v/(V+v).
This gives a quantitative conversion of the handoff ledger, without assuming its compressed dominance tournament has meaningful cycles.

Proof: strict coverage implies the endpoint condition. Conversely if the union of open danger arcs is not the full circle, some endpoint of its nonempty proper union is uncovered, because the finite family consists of proper open arcs. Hence every t belongs to at least one danger interval of owner i. In that interval write l for distance from t to the nearer endpoint along the interval; d_i(t)=h−v_i l, including its center. At that endpoint a strict protector has d_j(e)≤h−δ, and Lipschitz continuity gives d_j(t)≤h−δ+Vl. Therefore min d_i(t)≤h−max(v_i l,δ−Vl)≤h−δ v_i/(V+v_i)≤h−δ v/(V+v). This proves strict cover and the bound. Ties with several owners do not affect the proof.

For h=a/b in lowest terms, a strict gap at an endpoint of owner i is ≥1/(b v_i), so δ≥1/(bV). A separate stronger lattice quantization is available: maxima of the piecewise linear lower envelope occur at a cusp of one distance (value 1/2 or 0) or at intersection of two signed linear branches, where height is an integer divided by |±v_i±v_j|≤2V. Thus if M<h, h−M≥1/(2bV). In the robustness version allow independent phase shifts α_i; the first bound survives verbatim, whereas the rational quantization need not. The first bound uses named slack, not mere adjacency. It does NOT exclude an all-protected realized speed set; such an exclusion is exactly the remaining LRC proof burden.

This parallels the [named endpoint lifting](https://github.com/eliottcassidy2000/each-problem/commit/186241ae25ad82b743e60a03d43430e470e71ce1) by converting local physical gaps into a uniform certificate.
