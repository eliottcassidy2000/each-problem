# Transfer 2311 — Independent-phase peeling is diagonal in the missing-sector binomial basis

Source https://github.com/eliottcassidy2000/math/commit/be8f5ad52935fed6a80db68a5ecb1c6e8310d7db (kps S9 iid margins). Let N∈{0,...,q−1} count missing sectors, with sector 0 occupied by a pinned zero. Adding one independent uniform circle phase moves N to N−1 with probability N/q, otherwise unchanged. For binomial basis functions b_j(N)=binom(N,j), the transition T is exactly diagonal:
[
(Tb_j)(N)=(1-j/q) b_j(N).
]
Indeed b_j(N)−b_j(N−1)=binom(N−1,j−1), so N times that difference equals j binom(N,j). Therefore if an empty-sector dual polynomial is g=sum y_j b_j and the core has factorial moments S_j, then r independently free added phases give
[
E[g(N_r)]=\sum_j y_j(1-j/q)^r S_j.
]
This is an exact semigroup, preserving signed coefficients. In particular g=1[N=0] as a polynomial on the finite support gives the full cover via inclusion-exclusion. For arbitrary core the signed terms can oscillate in r, so rank or an unsigned correction norm does not by itself give monotonicity.

Physical realization: for fixed core E and added offsets m,m²,...,m^r, any relation involving these new coordinates of highest degree j and max coefficient H cannot hold for m>1+H(ΣE+r), by dominating the lower powers with the leading m^j. More explicitly Σ_{i<j} H m^i ≤H(j−1)m^{j−1} and the core term is ≤HΣE, so choose H=floor((m−1)/(ΣE+r+1)). Thus every bounded relation below H is a core-only relation. By transfer 2309 the actual sector expectation converges to the displayed independent-phase formula with O_{E,r,g}((log m)^{|E|+r−2}/m). This is a quantitative multi-stranger ladder in which scales are separated as powers, not arbitrary coordinated wide shapes.

Concrete AP-core limit check for final k=8..12, q=7, g the archived degree4/degree3/degree2 dual as appropriate. If the core consists of AP_j={0,...,j−1}, and remaining k−j phases are independent, maximal over j<k occurs at j=k−1 in all five rows. Values:
- k=8: 1567/7350
- k=9: 20698/46305
- k=10: 923/1764
- k=11: 482327/740880
- k=12: 28783/41160.

These are below the archived cap, and deleting additional independent phases from the correlated AP block lowers this particular finite family of values. Exact replay uses core histogram from all sector boundaries j/(7e), then repeated numerator update p'_n=((7−n)p_n+(n+1)p_{n+1})/7, p_q=0. This independently confirms the S29 one-stranger main term and isolates the actual multi-free-phase structure for AP cores. No claim that every large-spread shape decomposes in this form or that global LRC14 follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ed309d28561b839891f5e07885c30975f9a96bba — opus-2026-03-24-S319: tournament-graph bijection via tilings — even-graph subcode VERIFIED
- https://github.com/eliottcassidy2000/math/commit/9217d623d1740f190dc8e38594022d7801f46d68 — klein-2026-07-05-S137: close-out - HYP-4114 CONFIRMED (merge-grid attainment kernel-pure: M attained at m/(vi+vj); fiber-pigeonhole limit; THM-592 Lean face); SESSION-LOG + INDEX +
- https://github.com/eliottcassidy2000/math/commit/10a25f484b885cfaf010fb3b8352817baa7048a0 — codex-2026-06-03-S613: add LRC dimension descent salience audit
