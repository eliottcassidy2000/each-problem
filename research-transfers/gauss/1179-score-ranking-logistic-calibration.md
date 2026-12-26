# Transfer 1179 — the ranking analyzer's meaningful replacement for arctanh confidence
Source: https://github.com/eliottcassidy2000/math/commit/a198e467b55a22b3e669ce82839b63f770bc01ff (S20i).
For a complete tournament A, the source's Cartan energy fractions are identically 1/2: each unoriented pair has one symmetric and one antisymmetric entry pair of magnitude1/2. Its arctanh score transform is strictly monotone and gives the same ranking (except an artificial clipping tie), not a fitted confidence parameter. Its cyclic-triple high threshold 1/2 is also unattainable for n≥4, because c3=C(n,3)−∑binom(d_i,2) and convexity maximizes at balanced scores. (n3 cyclic reaches1; n4 max1/2, not >1/2.) A natural alternative is an actual calibrated scalar model.

## Complete-tournament Bradley–Terry geometry
Let θ∈R^n, ∑θ_i=0, probability of i beating j equal to σ(θ_i−θ_j)=1/(1+exp(−θ_i+θ_j)). The log-loss on observed arcs is
    L(θ)=∑_{i→j} log(1+exp(θ_j−θ_i)).
Its Hessian is the complete-graph weighted Laplacian with positive weights σ'(θ_i−θ_j)>0; hence strict convexity on the zero-sum plane. A finite unique minimizer exists exactly for a strongly connected tournament (n≥2). Indeed if T is not strong, its first SCC dominates the others; raise its values relative to the complement, preserving the sum, and all cross losses strictly decrease while inner losses stay fixed. If T is strong, a directed path runs from an index of smallest θ to one of largest θ. The loss terms along that simple path sum to at least the skill range R=maxθ−minθ, since log(1+e^t)≥max(0,t), and telescoping increments give R. Thus L≥R, proving coercivity and existence; uniqueness follows from the Hessian.

At the minimizer, score d_i equals predicted total ∑_{j≠i}σ(θ_i−θ_j); the gradient is prediction-minus-observation and its entries sum to zero. The fitted ranking agrees with sorted scores exactly, without clipping: if θ_i>θ_j the predicted score is higher (all other opponent predictors increase, and the common pair comparison increases), and vice versa. Thus no strict ranking information is added by this scalar model, but actual numerical gap calibration is added.

## Exact gap fences
For i,j with θ_i≥θ_j, x=θ_i−θ_j, D=d_i−d_j,
    tanh(x/2) ≤ D ≤ tanh(x/2)+(n−2)tanh(x/4) ≤ nx/4.
The direct i,j comparison difference is tanh(x/2). Every other opponent contributes between zero and tanh(x/4), the maximum difference of two translated logistic values (attained when that opponent lies at their midpoint). Since L(θ*)≤L(0)=binom(n,2)log2, the range of the finite MLE is at most M log2; then also D≥nσ'(R)x by the mean-value theorem, including two increments across the direct pair. These are deterministic, data-dependent bounds on fitted strength gaps, not confidence intervals or a proof that comparison data follows this model.

For n=1 choose θ=0 by convention. For incomplete/tied input one must fit an explicit observation model; strict convexity and existence need separate hypotheses. A fixed universal fraction cannot distinguish transitive from regular boards, and no numerical arctanh confidence is justified by such a fraction.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e49edaaf4d0b83dbf5bce824e7c0670839e2d162 — klein-2026-07-13-S292: large-speed one-interval bound — RIGOROUS single-speed conc≤(6/7+12/max(C))/|G(C)| (G(C)⊆G({c}) removes only 1/7 on [0,1/14)) ⟹ L({1}∪C)>0 for |G(C)|>6/49; but thin margin (leading 6/7≈1), fails for AP-dilates, full margin needs multi-speed equidistribution = a MILDER cancellation (not elementary). REFRAME: kps-THM-735 (simultaneous multi-peel) DISSOLVES my S289 isolation wall — 'composition order, not the families'; residual = {1}∪large-cluster (opus true-disc per-family). HYP-6550
- https://github.com/eliottcassidy2000/math/commit/0772e821642acd0aa1d878ec293c8ca7a6d64293 — opus-2026-03-16-S90ab: UNIT CIRCLE UNIFICATION — elements, polygons, simplices, dihedral
- https://github.com/eliottcassidy2000/math/commit/aa2009b04003349a043d4b03ec71757413b41a8b — opus-2026-07-20-S419: owner's triangle = Faulhaber power-sum triangle (flat-1 corrections, row-8 prediction 8,28,91,226,355,277,65,1); series 1 = H_n, series 2 = H_n+2^(n-1)-1 (Proth-diagonal increments); bilinear m*b+-1 rim unifies 2n+1/2^x+1/ns+1/(N+1)D-1/K(m+1)+1/183=13*14+1; HYP-8155 + 2 scripts + reflection + session log
This gives the source's ranking tool a well-defined variational meaning and a clear strong-connectivity failure mode, without inventing a new spectral ranking that cannot differ from scores in the complete scalar model.
