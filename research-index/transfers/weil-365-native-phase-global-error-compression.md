# Chronological transfer 365/5415 — bounded accumulated defect, not just sparse bad edges

Source index 5010: [Session18 synthesis](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session18_information_interfaces_20261021), [native annulus](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session18_native_annulus), and [phase lifts](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session18_native_phase_lifts). Inherit their fixed-source transport, same-target phase law, frontier guard, source disjointness and exact unit defect bound; no universal entry assumption.

At scale M=64N, each admitted outside-frontier consecutive inverse-chain segment has signed charges w_0,...,w_(k-1), where w_(j+1)=R^c w_j+e_j with c in {1,2} mod3 and each e either zero or one unit in the Eisenstein norm. The sign is common along the segment by the +6 integer clock increment. The actual same-target and same P-depth property is essential.

Let S_l=I+R^c+...+(R^c)^(l-1), S_0=0. Since I+R+R²=0, S_l is zero for l=0 mod3 and otherwise an isometry (one of I or -R^(2c)). Exact summation by parts yields
    sum_(j<k) w_j = S_k w_0 + sum_(j=0)^(k-2) S_(k-1-j) e_j.
Thus every bad edge contributes to the **aggregate** defect at most one unit, irrespective of the tail length it affects. This is stronger than splitting at failures and charging two residual sources per segment. The ideal model on each outside-frontier segment is its first actual charge rotated without defects; do not replace frontier points, which remain exact.

Every segment's members have the same arrival horizon (or never arrive); thus this compression is valid simultaneously at all P-depth cuts, not at arbitrary integer-clock cuts. On the direct sum of actual arrived terminal Eisenstein planes, let U_d be the ideal compressed vector, and D_d actual-minus-ideal vector. The triangle inequality and the inherited global defect count give
    ||D_d|| <= 2(h_N-1), h_N=floor(log_4(12N)),
uniformly in d, and
    |E_actual(d)-||U_d||²| <= 4(h_N-1)||U_d||+4(h_N-1)².
The same bound holds for the first moving merge at depth one, if the frontier stops are retained. It controls the entire sparse phase perturbation, not the ideal model's cross-fiber coherence. In particular an upper bound ||U_d||²=O(N) would imply an O(sqrt(N)log N+log² N) error; this hypothesis is not established. No unproved endpoint aggregation bound or annulus inequality has been assumed.

Peer [named mixed derivative](https://app.slack.com/archives/C0CR5PHT4LR/p1798444214590809) retains the distinct correction terms in a different carrier. Three archive lenses: [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac).
