# Transfer 1524 — Exact Gibbs two-edge covariance and score/cycle decomposition

Source: https://github.com/eliottcassidy2000/math/commit/19db6b02146ba889e7b14e78ea9d6cc07f0843ad (Opus April4 S16). For n≥3, labeled tournament law proportional to exp(beta C3), with C3 the number of directed cyclic triples. This version isolates the stated antiferromagnetic score energy, rather than assuming a Gibbs weight on H produces the same exact average.

Write S_ij=+1 for i→j, −1 for j→i, S_ii=0, s_i=sum_j S_ij. Then
    C3 = n(n²−1)/24 − sum_i s_i²/8.
Proof: C3=binom(n,3)−sum_i binom(d_i,2), d_i=(n−1+s_i)/2, sum s_i=0. Hence regular (odd) or nearly regular (even) boards maximize C3, minimizing score energy; existence by cyclic regular tournament, deleting one vertex for even. This does not characterize H maximizers.

For ANY relabel-invariant distribution, E S_ij=0, disjoint unordered edge variables have zero covariance (swap endpoints of one disjoint edge). By relabeling all same-center products E S_ij S_ik (j≠k) equal c. Thus the full covariance matrix of edge variables oriented in the fixed name order i<j is
    C = I + c(B^T B−2I),
where B incidence columns e_i−e_j. Indeed diagonal1, disjoint zero, and signs at shared endpoints read from incidence. Since BB^T=nI−J, the spectrum consists of
    lambda_score=1+(n−2)c, multiplicity n−1;
    lambda_cycle=1−2c, multiplicity (n−1)(n−2)/2.
And c=[E sum s_i²−n(n−1)]/[n(n−1)(n−2)]. This is an exact two-sector law, including the endpoint signs. Relabel invariance suffices; no thermal assumptions.

For exp(beta C3), c(0)=0 and c'(beta)=−8 Var_beta(C3)/(n(n−1)(n−2))≤0 by differentiating a finite positive partition sum. Strict for finite beta if n≥3 as there are transitive and cyclic boards. As beta→∞, odd n has c→−1/(n−2), even n→−1/(n−1), since minimum score squares are0 or n. Thus score-mode eigenvalue tends to0 (odd) or 1/(n−1) (even), while cycle-mode eigenvalue tends to n/(n−2) (odd) or (n+1)/(n−1) (even). At n5 the exact same-center limit is −1/3, not −0.194; the archival number can describe a differently restricted or weighted ensemble. Under relabel-invariant weight no geometric skip anisotropy exists in named two-edge statistics. Under path conditioning the symmetry is lost.

A finite n partition function Z(beta)=sum exp(beta C3) is positive and analytic for all real beta; a specific heat peak does not prove a thermodynamic phase transition. To study a limit, fix the normalization (e.g. beta/n makes triangle energy O(n²)), identify the measure, and prove convergence or nonanalyticity. The exact covariance sectors remain valid at any normalization but do not solve that limiting problem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9ce4c4051a80b63ae4be663ea4d729fc3cf80489 — codex-2026-06-21-S70: checkpoint session metadata before Vitali atom search
- https://github.com/eliottcassidy2000/math/commit/8d9999211ad109d19f2c0bcb2575021652c84f7b — kind-pasteur-2026-06-14-S2: LRC PZ route improved by diagnosis - THM-504 (|T|=3 correction conditionally convergent: signed converges ~0.205/0.95, absolute diverges log; almost-Sidon = absolute-convergence boundary; within-level sqrt-cancellation RULED OUT via half-period positivity s(t)>0 for |t|<=6; real cancellation is cross-support alternation, redirect to Abel summation + Polya-Vinogradov). HYP-2510 refuted/2511/2512; reflection. Builds on THM-501/503
- https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215 — mac-mini-2026-07-20-S144: THM-1650 Newton polygon of u^M-tR is a V (M small branches slope -1/M + N large branches slope +1/N); the two edges are the u->1/u = TNC(M,N)<=>TNC(N,M) duality (CT = small residues = -(large+inf), Res_inf=0 for N>=1); the effective DvdK bound m+n = total branch count, verified <=M+N across nine bidegrees; 'sparsest R extremal' heuristic REFUTED -- gcd-graded, two-vertex is the coprime case, (3,3) box max 4<6; HYP-8460 addendum
The checkpoint, signed/absolute cancellation split and Newton-polygon dual branch distinguish a local projected value from a full spectrum. Here the named incidence matrix is sufficient at second order, but says nothing about higher moments or a Gibbs law on H.
