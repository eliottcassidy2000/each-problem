# Plasma clock mixtures: finite noisy coefficient intervals and sample-cost ledger

Read [clock_mixtures.tex L401–600](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/clock_mixtures.tex#L401-L600): the countable odd-target countermixture conclusion, atomic-lattice average, weaker tail hypothesis, sharp one-sided integral test using g_*, divergence proof and beginning of the alternating signed-lattice construction in the convergence direction. The following extension uses the source's lattice mass identity and its one-sided weighted contamination inequality, not the uncompleted convergence construction.

Fix proposed clock P0 and phase z0; let c be its normalized atom coefficient. For finitely many positive sites t_i in its lattice, set C_i = M(2^(-t_i) E_y)/(m 2^(-t_i)), a_i=g_*(t_i)>0. The paper proves C_i=c+e_i with e_i≥0 and sum a_i e_i≤B=J_g(w)/m. Assume a known bound B (rather than just finiteness). The coefficient c≥0 is proportional to the mixture atom weight by the source's known clock normalizer.

## Exact finite read interval in the budget relaxation

Suppose readings z_i satisfy |C_i−z_i|≤δ_i. Define l_i=z_i−δ_i, u_i=z_i+δ_i. Necessary and sufficient for a candidate c to satisfy the finite relaxation is

    0≤c≤min_i u_i,   sum_i a_i (l_i−c)_+≤B.

Indeed pick e_i=max(0,l_i−c); then c+e_i∈[l_i,u_i], and all other admissible e_i cost at least as much. Hence the feasible set is exactly a closed interval [c_-,c_+] if nonempty; c_+ = min_i u_i, c_- is zero if the budget test passes at zero and otherwise the unique threshold where the hinge sum falls to B (for B=0 use max(0,max l_i)). Sort l_i and scan affine pieces, or binary-search; no nonlinear recovery assumption. Additional true-mixture restrictions may narrow this interval: sharpness is for the finite budget relaxation, not a construction of actual competing clocks.

For uniform error δ and W=sum_i a_i, every compatible c lies in that interval whose length is ≤B/W+2δ. Proof: c_+−δ≤min z_i, so each l_i≥c_+−2δ. Apply the budget at c_-. Equivalently all noiseless reads have c≤min C_i≤c+B/W. The relaxation's worst-case width B/W+2δ is attained at a constant observed level sufficiently large for c_->0, because each site then spends the same excess. This gives a finite precision interpretation of the divergent integral criterion. For g(t)=1/(t log^β(2+t)), 0≤β≤1, W(T) has leading scale P0^(-1) (log T)^(1−β)/(1−β) for β<1 and P0^(-1) log log T at β=1. Thus at the borderline the uniform deterministic error guarantee from this sole moment budget requires double-exponentially large scale cutoff for small error. This is a statement about the budget method, not a lower bound on all physical observation methods.

## Exact sampling variance of one weighted read

For finite sites the carriers A_i=2^(-t_i)E_y are mutually disjoint modulo M-null sets under the source's separation property: for each clock atom or diffuse phase, the scales only contribute their own carrier masses, with zero mass on other scales. Let X_1,...,X_N be independent samples from M and set

    Y(X)=sum_i [a_i 2^(t_i)/m] 1_{X∈A_i},
    c_hat=(1/(NW))sum_{j=1}^N Y(X_j).

Even in the presence of other clocks, E c_hat−c=sum a_i e_i/W∈[0,B/W]. Disjointness gives the exact variance

    Var(c_hat)=[sum_i a_i² 2^(t_i) C_i/m − (sum_i a_i C_i)^2]/(N W²).

By the budget, this is at most

    [c sum_i a_i² 2^(t_i) + B max_i(a_i 2^(t_i))]/(m N W²).

The c term may be bounded by 2^P0 using the source coefficient bound. This is a rigorous iid-sampling cost estimate with correlated multinomial carrier counts treated correctly (not independent normalized read noise). Chebyshev gives absolute error B/W+epsilon with failure at most Var/epsilon². It separates deterministic alias budget, measurement noise, and empirical sample count. Even the ideal law-based identifiability theorem does not make astronomical scale masses readily observable, and no finite observed trajectory has been identified with a sample from M.

Archive lenses: [weighted residue cut decoder](https://github.com/eliottcassidy2000/math/commit/28641abc7d54fd0ca256bbf4619101b06cc992b4) keeps one cost across all reports rather than per-site errors; [weighted downward quotient degree tariff](https://github.com/eliottcassidy2000/math/commit/2b26934b208e3e6f5c457c187ee94064ad5d8d0e) solves a named piecewise-linear shared budget; [unequal Ferrers panels](https://github.com/eliottcassidy2000/math/commit/f491c45f39f9c0e81a81296d1466cb27c1745e99) shows how weighting changes a read budget without changing the underlying gap. In the Collatz thread Lagrange's independent panel conditional variance separates sampling noise from physical coupling; here the exact coefficient relaxation likewise separates actual mixture constraints from the observation budget. No convergence proof.
