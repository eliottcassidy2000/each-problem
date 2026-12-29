# Transfer 1490: exact two-sector tournament Gibbs covariance

Source [Opus Apr 4 S16, antiferromagnetic framework](https://github.com/eliottcassidy2000/math/commit/19db6b02146ba889e7b14e78ea9d6cc07f0843ad). The score-energy identity leads to an exact covariance law, rather than a finite-order "phase transition" inferred from a peak.

Let S be the skew orientation matrix, S_ij=+1 for i→j and −1 otherwise. Put Q=||S1||² and c3 count directed cyclic triples. For any tournament
c3=(n³−n)/24−Q/8,
since outdegree d_i=(n−1+s_i)/2 and each transitive triple has unique source. This identifies the exact energy, not just a correlation.

## 1. Every permutation-invariant distribution has two covariance sectors
Use coordinate X_(ij)=S_ij for i<j, B the oriented incidence matrix whose (ij) column is e_i−e_j. Under any distribution invariant under relabeling (including a single uniform isomorphism orbit or a Gibbs weight depending on invariant Hamilton count), E X=0 by endpoint swap. The covariance of disjoint edges is 0, by that same endpoint swap fixing the other edge. For distinct j,k, the shared-outgoing covariance c=E[S_ij S_ik] is constant by relabeling; sharing a head has identical sign, and a head-tail incidence has opposite sign by skew symmetry. Each diagonal variance is1. Hence
Cov(X)=I+c(BᵀB−2I),  c=(E Q−n(n−1))/(n(n−1)(n−2))  (n≥3).
The displayed scalar follows by expanding sum_i (Σ_j S_ij)^2. Since BBᵀ=n I−J, BᵀB acts by n on the cut space im Bᵀ of dimension n−1 and by 0 on cycle space ker B of dimension (n−1)(n−2)/2. The covariance eigenvalues are exactly
λ_cut=1+(n−2)c=E Q/[n(n−1)], and λ_cycle=1−2c.
Thus equal mean single-edge flip magnitudes by symmetry do not imply a scalar covariance spectrum; the two representation sectors differ when c≠0. In particular for any fixed class with uniform relabeling, the covariance is determined **only** by its score-square energy Q, not by a choice of positional labels. Anisotropy in an individual named chart is distinct.

## 2. Triangle-fugacity Gibbs model: exact correlations
Take the measure proportional to e^(β c3), β≥0. Then it is equivalently proportional to e^(−βQ/8). At β=0, E Q=n(n−1) and c=0 by independent orientation. Differentiation gives d E Q/dβ=−Var_β(Q)/8, strictly negative for finite β when n≥3 because Q is nonconstant. Thus c<0 for β>0, with exact bounds
- odd n: −1/(n−2) < c <0;
- even n: −1/(n−1) < c <0
and the lower endpoints are attained as β→∞. Indeed odd n admits regular carousel with Q=0; even n has odd scores, Q≥n, attained by deleting a vertex from a regular odd carousel (remaining scores ±1). At zero temperature the eigenvalues become cut0/cycle n/(n−2) for odd n, cut1/(n−1)/cycle(n+1)/(n−1) for even n. At fixed finite n the partition is a finite positive sum of exponentials, analytic on the real β-axis. A heat-capacity peak is not a singular phase transition. At any β≥0, even varying with n, all these invariant two-point correlations are O(1/n); any persistent positional near-neighbor order must come from explicit conditioning on the frame or a different noninvariant observable.

## 3. No positive-temperature singularity at the leading dense free-energy scale
Use the natural dense scaling e^(β c3/n), β≥0, and Z_n(β)=Σ over all labeled tournaments of that weight. Writing E_0 for uniform independent arcs,
Z_n(β)=2^N exp(β(n³−n)/(24n)) E_0 exp(−β Q/(8n)).
Since Q≥0, the expectation is ≤1; Jensen and E_0Q=n(n−1) give log expectation≥−β(n−1)/8. Consequently uniformly over bounded β≥0,
log Z_n(β)/n² → (log2)/2 + β/24.
The limiting dense free-energy density is affine on the nonnegative-temperature side, with no singularity at any positive β. This does not settle lower-order (n-scale) thermodynamics, negative β, or the fixed-Hamilton-spine Ising model. It does give a rigorous correction to interpreting the archived small n specific-heat peak as a general thermodynamic transition.

All relations are exact or proved uniform bounds; no numerical fitting. Three archive lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [right-frame averaging audit](https://github.com/eliottcassidy2000/math/commit/fb065abda66fc7cc8861e46b9f389506340b728d), [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The peer [two-coordinate integral Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) keeps actual lattice sectors; here the two real covariance sectors have a separate physical interpretation. No Hardy, Chan–Pak, or quantum phase transition claim.
