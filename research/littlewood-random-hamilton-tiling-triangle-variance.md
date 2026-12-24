# Random Hamilton tilings: exact triangle variance, local influence and asymptotic law

Transfer 323/5413, actual index 59, [Opus 2026-03-06 S1](https://github.com/eliottcassidy2000/math/commit/a9f451f4d37dfabc2c1c9559ded48b33c5e87c74). The archive gives the correct mean triangle count on the Hamilton tiling cube but several incorrect variances. A signed incidence representation makes the exact fluctuation and local flip price transparent.

## Linear/quadratic expansion and exact variance

Fix the Hamilton backbone 0→1→...→n−1 and orient all remaining arcs independently with equal probability, n≥3. Let G be the undirected complement of that backbone path (the free-edge graph), m=C(n−1,2), B its ordinary oriented incidence matrix (column for i<j has +1 at i, −1 at j), x a Rademacher variable on every free edge (forward +1), b=e_0−e_(n−1) the fixed backbone skew-score contribution. Then the full skew score vector is
s = b+Bx.
The usual score identity reads c3=n(n²−1)/24−||s||²/8. Expanding gives
c3=mu−1/4 ∑_e (B^T b)_e x_e−1/4 ∑_(e<f sharing a site) (B_e^T B_f) x_e x_f,
mu=[C(n,3)+n−2]/4.
Every quadratic monomial is a simple named wedge, coefficient ±1/4; all distinct monomials are orthogonal under the cube measure.

The free degrees are n−2 at the two endpoints, n−3 at all interior vertices. The sum of squared linear coefficients before their 1/4 factor is 2(n−1): the long corner edge has value2, and 2(n−3) other endpoint free edges have magnitude1. The number of wedges is
L=2 C(n−2,2)+(n−2)C(n−3,2)=(n−2)^2(n−3)/2.
Therefore **Var(c3)=[(n−2)^2(n−3)+4(n−1)]/32**. This is exact all n and corrects archived n4,5,6 variance entries:
- n=3, 2 tilings, mean 0.5, variance 0.25.
- n=4, 8 tilings, mean 1.5, variance 0.5.
- n=5, 64 tilings, mean 3.25, variance 1.0625.
- n=6, 1024 tilings, mean 6, variance 2.125.
- n=7, 32768 tilings, mean 10, variance 3.875.

## Exact local flip law

For a free edge e=(i,j), flip x_e. The change in c3 is (x_e/2)[b_i−b_j+sum_(f wedge-adjacent e) (B_e^T B_f)x_f]. The sum consists of L_e=deg_G(i)+deg_G(j)−2 independent signed fair bits, independent also of x_e. Hence Δc3 has the exact symmetric distribution of half of a fixed integer shift a=b_i−b_j plus L_e fair signs, multiplied by an independent sign.

Mean square influence:
- long corner (0,n−1): (n−1)/2;
- other free edge touching one endpoint: (n−3)/2;
- both endpoints interior: (n−4)/2.
These are actual triangle-count sensitivities, not class identification probabilities. All positions having the same endpoint type have identical single-flip distribution even if their gaps differ. Higher Hamilton statistics need not share this three-type collapse.

The global complement x→−x fixes the quadratic part and negates the linear part. Thus c3(flip)−c3=(1/2)b^TBx, with exact variance (n−1)/2 under independent tilings. This is precisely the boundary flux from [pass322](https://github.com/eliottcassidy2000/each-problem/commit/e1c533f8d293fe1404d34eade9d36848aa9d18d2) expressed in incidence coordinates. Conditional GS reflection changes the correlations; that earlier binomial law is not the independent-cube law.

## Gaussian triangle fluctuation (all orders, unconditioned uniform tiling cube)

Let Q(x)=sum_(e<f sharing a site) (B_e^T B_f)x_e x_f and L=Var(Q)=Theta(n³). The linear term has variance O(n), negligible. Show Q/sqrt L tends to N(0,1) by direct replacement, without assuming independent wedges.

Replace the free-edge signs one by one by independent standard Gaussian g_e. For a fixed edge, Q/sqrt L is an affine function of that variable with random slope D_e, a linear combination of the other independent hybrid coordinates. Its variance is L_e/L=O(n^-2). Every hybrid coordinate has mean0, variance1, third moment0 and fourth moment≤3, so E[D_e^4]≤3(L_e/L)^2. Taylor expansion of exp(it Q/sqrt L) in the edge variable through degree3 bounds each replacement error by O_t(E[D_e^4]); summing O(n²) edges gives O_t(n^-2). Thus it suffices to prove the limit for Q(g).

For Gaussians, Q(g)=1/2(g^TB^TB g−2m)−sum_e(g_e²−1). The latter term has variance 2m=O(n²), negligible relative L. The first term is distributed as 1/2 sum_i λ_i(Z_i²−1) with independent standard normals and nonzero λ_i eigenvalues of graph Laplacian BB^T. Its variance L+2m agrees asymptotically with L. Since G is a subgraph of K_n, λ_max≤n, and sum λ_i²=2L+4m=Theta(n³), the maximum squared weight fraction is O(1/n). Lyapunov's condition follows using the finite fourth moment of Z_i²−1. Hence Q/sqrt L tends to standard normal, and the centered normalized c3 does as well (opposite sign is immaterial). This establishes asymptotic Gaussian behavior without treating the overlapping wedge variables as independent. It concerns typical uniformly random Hamilton tilings, not rare or extremal boards.

## Size bias connects the random tiling cube to ordinary uniform tournaments

For any isomorphism-invariant statistic F, the uniform tiling law satisfies
E_tiling[F] = E_uniform[H F]/E_uniform[H].
Proof: count tournament labels together with a marked directed Hamilton path and relabel that path to the fixed backbone. Every uniform labelled tournament appears with H choices of marked path; each fixed-backbone orientation has n! equivalent marked-label encodings. Thus the tiling law on isomorphism classes is exactly the H-size-biased uniform tournament law, not the uniform law on isomorphism classes.

For instance E_tiling[c3]−E_uniform[c3]=(n−2)/4 implies exact Cov_uniform(H,c3)/E_uniform H=(n−2)/4. Uniform triangle indicators have pairwise zero covariance (even when sharing one arc, conditional means are 1/4), so Var_uniform(c3)=3 C(n,3)/16. Combining the [peer's proven uniform Hamilton relative variance](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) of 2/n+O(n^-3) gives Corr_uniform(H,c3)→1. That is not a proof that a triangle-maximal board maximizes H, nor an extrapolation of the archived tiling correlations at n≤6.

Also total variation of tiling vs uniform on isomorphism classes is at most 1/2 sqrt(Var(H)/(EH)^2)=O(n^-1/2) by Cauchy–Schwarz. Thus fixed normalized invariant statistics have the same weak limit in the two ensembles whenever one exists. Moment convergence under size bias requires its own uniform integrability and is not asserted solely from TV.

Replay: 33866 independent complete tiling boards across n=3..7, compute exact triangles and every single free-edge flip. The variance and every influence agree with the formulas, no sampling. For n7 mean10, variance3.875; influence values 3,2,1.5 for corner, other endpoint, and interior respectively.

Three archive lenses: [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [topological cut-cycle coordinates](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [reverse-Markov max-gap read](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0). The peer's [first Walsh interface energy](https://github.com/eliottcassidy2000/each-problem/commit/3545797a295eb22dbb3027a22134ebb786f63e3) also separates fixed signs from random fluctuations; here graph incidence gives the whole triangle response and a Gaussian replacement proof.
