# Transfer 1020 — exact row-stochastic symmetric/skew energy baseline

Source: [KPS S18u](https://github.com/eliottcassidy2000/math/commit/64fe7cd3a86546146ddb2fc9ecb2f185273b976e) separates the rigorous matrix decomposition from speculative language-model modular symmetry. We give a clean null model and exact constraint decomposition to use before interpreting any observed attention energy ratio. No empirical data or claim about a specific trained model is needed.

Let A be n×n row-stochastic, J=11^T/n, and K=(A−A^T)/2. In orthonormal coordinates with first vector 1/sqrt n, A=[[1,b^T],[0,C]], since A1=1. Then
A−J=[[0,b^T],[0,C]].
Writing C=S_C+K_C in symmetric and skew parts, the energy split is exactly
||skew(A)||_F²=||b||²/2+||K_C||²,
||sym(A−J)||_F²=||b||²/2+||S_C||².
The column-imbalance energy ||b||² is shared equally between the two, and b=0 iff A is doubly stochastic. Any inference about separate directional and cooperative energies that omits this shared term can double-count an effect. In particular the full matrix dimensions alone do not predict their ratio.

## Exchangeable random row theorem
Suppose rows of A are independent Dirichlet(alpha,...,alpha), alpha>0. The common entry mean is 1/n and variance V=(n−1)/[n²(n alpha+1)]; within a row the covariance between distinct entries is −V/(n−1). These follow directly from the Dirichlet integral or symmetry and its second moment. Then
E||A−J||²=(n−1)/(n alpha+1),
E||K||²=(n−1)²/[2n(n alpha+1)].
Proof: sum n² variances for the first identity. For the second every off-diagonal difference A_ij−A_ji uses independent rows and has variance 2V; count n(n−1) entries with factor 1/4. Thus the ratio of *expected centered energies* is exactly (n−1)/(2n), independent of alpha. This is not the expectation of the random ratio. The uncentered skew fraction is instead (n−1)²/[2n²(alpha+1)] because E||A||²=n(alpha+1)/(n alpha+1) (equivalently 1+centered energy).

Further, for delta=A−J, row covariance is lambda P with lambda=1/[n(n alpha+1)] and P=I−J. Independence means E(delta_ij delta_kl)=lambda 1_{i=k}P_{jl}. In the orthonormal coordinates above the b block has n−1 uncorrelated entries of variance lambda and C has (n−1)² uncorrelated entries of variance lambda. Therefore E||b||²=(n−1)lambda, E||K_C||²=(n−1)(n−2)lambda/2. Removing column imbalance via double centering from the centered matrix leaves expected skew energy fraction (n−2)/(2(n−1)). This exactly prices the change due to a genuine constraint, rather than comparing unconstrained Cartan ranks to neural layer depths.

For any nonnegative A, ||skew(A)||²<=||sym(A)||² by entrywise (a−b)²<=(a+b)²; equality iff A_ii=0 and A_ij A_ji=0 for all i≠j. This characterization is attained by a directed cyclic permutation matrix at n>=3. These are baseline/feasibility facts, not a phase transition, nor a statement about masked or trained attention.

Three archived lenses:
- https://github.com/eliottcassidy2000/math/commit/70ae217f68d46cd5c7c2ff2fd474952ca17432f4 — klein-2026-07-01-S84: HYP-3819 -- predicted excess(8)=4 = #{SC on 8 vtx, |Aut|>8} (seq 0,0,0,1,3,4; rho(8)=17 != C(n-4,2)=19, falsifiable). On 8 pts |Aut|>8 -> {9,15,21}; via fix(sigma1)Ufix(tau5): 20 classes, SC=4 (all |Aut|=9; Paley+-v |Aut|=21 & |Aut|=15 NOT SC -- vertex breaks Paley SC). WHY SC-among-super-symmetric rigorized: SC<=>in-W (HYP-3810) x rarity(small fiber); rare-off-W absorbed by bulk, rare-in-W forces dimension => SC filter=in-W filter. Lower bound = strategy (independence open). 21=3*7 bridge: |Aut(Paley_7)|=norm(sqrt21)=OPEN-Q-108 residual; g(3)g(7)=-sqrt21 verified; Paley Cayley spectrum=g(7)=i*sqrt7. Principle saved to memory. External: Annals LTC left-right-Cayley complexes, pipeline-math Lean formalization target, CS6840 minimax. +reflection +2 scripts
- https://github.com/eliottcassidy2000/math/commit/e5616ec5f7d6e3dfd26e3cbc1a50ea8f84dd9c2a — klein-2026-07-07-S153: the ANCHOR FLOOR (HYP-4748) -- finite order statistics for kps-S57's inf_E E[maxgap]>1/7; AP minimizes E[maxgap] (48% margin, descent converges to AP); origin saturates the AP max gap (gap@0=maxgap a.e.); PZ-ceiling + residues-mod-14-seam guardrails
- https://github.com/eliottcassidy2000/math/commit/0183b42b580802668582366e5e5d30eb692955df — kind-pasteur-2026-03-21-S19d: Chemistry — benzene sigma=18=h(E7), cyclobutadiene=7=forbidden, Lucas-Coxeter bridge
- The peer's heterogeneous [guard-bank precision tariff](https://github.com/eliottcassidy2000/each-problem/commit/96515d6c60535e84e328fc5bf037d3d45c899227) likewise separates a physical constraint from an unconstrained matrix count.
