# S21 — Every fixed Hamilton observer has a Laplacian limit law

Transfer 318/5399, named index 2600, source [mac-mini:2026-06-29:S21](https://github.com/eliottcassidy2000/math/commit/5116b345b19f09f143b5d9e59f87816130174253). The archived variance formula is correct; its Poisson-like assertion Var(H)~E[H] is not: relative variance ~2/n, hence Var(H)~2 E[H]^2/n. Concentration does not imply a Poisson law for H or worst-case runner existence.

## 1. Marked observer and a sharper remainder

Let H count directed Hamilton paths of the uniform labelled tournament, R=H/(n!/2^(n−1)). Fix any deterministic simple graph G of revealed arcs. Its signs X_e are independent Rademachers. Write m=|E(G)|, W=Σ_v binom(deg(v),2), Δ=max degree, a=2/(n)_2, (n)_k falling factorial, and Y=E[R|X_E]−1. We use the archived exact Walsh formula: a nonconstant support is a vertex-disjoint union of positive even-length paths; when it has 2r edges and c components, coefficient magnitude 2^c/(n)_{2r}. Proof by contracting the runs in each permutation: branching/cycles are impossible; independent reversals of each block cancel odd lengths and double even lengths. Each surviving block arrangement has (n−2r)! orders. Conditional expectation deletes all supports not contained in E.

The degree-two predictor is Q=−a Σ signed outward products over wedges. In particular Var(Q)=a²W. Every surviving forest with 2r edges can be split into r wedges along the even paths. Choose a deterministic endpoint orientation per component, split consecutive edges in pairs, and retain the unordered wedge set. This encoding is injective (union recovers the support), so the number of supports is at most binom(W,r). Since (n)_k≥(n/e)^k for 1≤k≤n (geometric mean of largest k factors at least (n!)^(1/n)≥n/e), and c≤r, the squared norm of degree 2r is at most (4e^4W/n^4)^r/r!. Therefore
\[
 \operatorname{Var}(Y-Q)=O(W^2/n^8),\qquad V(G)=\operatorname{Var}(Y)=a^2W[1+O(W/n^4)].
\]
Uniform over all fixed graphs, and zero when W=0. The archived O(1/n) relative bound is recovered using W≤n binom(n−1,2), but the new correction is smaller on sparse masks: for W=Θ(n), relative O(n^-3). More precisely the degree-four term is (4 P_4 + 16 D_{22})/(n)_4², P_4 the number of unordered four-edge paths and D_{22} the unordered vertex-disjoint wedge pairs; remainder O(W³/n^12). At bounded degree P_4=O(n), D_{22}=W²/2+O(n), so the first correction is 8W²/(n)_4²+O(n^-7).

For a bank with m≤n−1, the archived star optimum has a shorter uniform analytic proof (no n≤63 separate check). Let D=binom(m,2)−W count disjoint edge pairs. Every support of degree 2r≥4 contains such a pair, so count≤D binom(m−2,2r−2). Relative to the lost degree-two mass a²D, the sum of all higher degrees is bounded by
\[
 \sum_{r≥2,2r≤m} \frac{4^{r-1}}{(2r-2)!(n-2)_{2r-2}}.
\]
Put k=2r−2; since k≤n−3, (n−2)_k≥(k+1)!. First term≤1/3, successive ratios≤1/60. Strictly below 1. Thus exactly pairwise-intersecting banks maximize, i.e. stars and the triangle tie at m=3. This is an alternative proof, not a new priority claim.

## 2. Full limit law, not just explained variance

Take a sequence G_n with W→∞. With arbitrary fixed orientations for its edges, let D be the vertex-edge signed incidence matrix and B=2I_m−DᵀD. Then B has zero diagonal, off-diagonal entries −product of endpoint signs if two edges form a wedge, 0 otherwise, and tr B²=2W. Up to o(1) in L²,
\[
 \frac{Y}{a\sqrt W}=\frac{X^T B X}{2\sqrt W}.
\]
Let Z_e be independent standard normal variables. The displayed quadratic form has the same weak asymptotic laws as ZᵀBZ/(2√W), uniformly over G_n in the following sense: the difference of their characteristic functions at any fixed real t goes to zero. Replace signs one at a time. Zero diagonal makes the quadratic expression affine in the replaced variable; the first two Taylor terms match. The third-order characteristic error is at most C_t E|L_e|³ for L_e=Σ_{f≠e}B_ef X_f/√W (some other coordinates already Gaussian). Its fourth moment is at most 3(E L_e²)² by independent centered variance-one variables and fourth moments≤3. Therefore E|L_e|³≤C(Σ_f B_ef²/W)^{3/2}. The sum of influences Σ_eΣ_f B_ef²/W is 2, each at most 2Δ/W. The replacement error is O_t(√(Δ/W))→0 because W≥binom(Δ,2). No fixed maximum-degree hypothesis needed.

Diagonalizing B gives law Σ_j b_j (Z_j²−1)/(2√W), with eigenvalues b_j, trace zero. In particular the normal limit occurs **if and only if** Δ=o(√W).

Sufficiency: |b_j|≤2Δ by row sums and sum b_j²=2W. The largest scaled eigenweight tends to zero, so the independent centered squares satisfy Lyapunov (third moments), variance 1. Necessity: the largest Laplacian eigenvalue of DDᵀ is at least Δ by the diagonal Rayleigh quotient. Thus B has a negative eigenvalue of magnitude ≥Δ−2 when Δ≥3. If Δ/√W fails to tend to zero, a subsequence has a scaled eigenweight bounded away from zero. The fourth cumulant of the Gaussian quadratic sum is 48Σ(b_j/(2√W))^4, bounded below along that subsequence. Its eighth moments are uniformly bounded (expand independent centered variables, use Σ weights²=1/2 and bounded individual weights), so convergence to a standard normal would force its fourth moment to 3, contradiction. Characteristic equivalence transfers the same obstruction to the signed observer. This proves the criterion.

More generally every subsequential weak limit is a sum of an independent centered Gaussian and negative centered chi-square components:
\[
 G_0\sqrt{1-2\sum_j\theta_j^2}-\sum_j\theta_j(G_j^2-1),\quad \theta_j≥0,\quad \sum\theta_j^2≤1/2.
\]
Here the θ_j are subsequential limits of the decreasing negative eigenweights (λ_j(DDᵀ)−2)_+/(2√W), padded by zero. Positive eigenvalues of B are ≤2 and hence individually vanish after scaling. To justify the representation, extract a subsequence of all ordered weights, split off the first J negative weights, and Taylor-expand the log characteristic functions of remaining independent centered squares to second order. Error≤C_t(max remaining abs weight)Σ remaining squares; let J→∞. The limiting series converges in L² and the leftover variance is Gaussian. This is a Laplacian criterion for observable information, not the deterministic spectrum of a full tournament.

Examples: n−1-edge star gives negative (χ²₁−1)/√2, while a path of n−1 edges gives a standard normal (maximum degree 2). Disjoint stars with growing spoke counts in fixed ratios produce a finite sum of independent negative centered χ²₁ components; small disjoint wedges supply a Gaussian background. This explains why maximizing a scalar variance and recovering the type of fluctuation are different tasks. Full board Δ=n−1 and W~n³/2 also gives a normal limit, consistent with the earlier Gaussian theorem. None of this settles adaptive observation, score-conditioned Bayes risk or Chan–Pak.

## 3. Sources, checks and handoff

- [Fixed arc star theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/random_tournament_hamilton_path_optimal_fixed_arc_reads_20261213.md): original optimum and O(1/n) relative bound; the new wedge-splitting estimate prices sparse banks more tightly and extends to limit shape.
- [October Hessian channels](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session28_modular_spectral_20261022/session28-weil/REPORT.md): the literal signed incidence matrix, now on an arbitrary observation graph rather than all arcs.
- [Correlated Gaussian arrow clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/dickman_correlated_gaussian_arrow_clock_maxcut_20261210.md): projected precision preserves marked covariance, an analogous reason to keep a matrix rather than its trace.
- Peer [degree-four centered chi-square limit](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) and [four-deck versus multiplier stabilizer](https://github.com/eliottcassidy2000/each-problem/commit/99269acfd3201c4f956f182743391b18e227999f) distinguish distributional modes from aggregate counts.

Exact independent replay: enumerate all graph masks for n=3..6, weight valid even-path forests by 4^c((n−2r)!)²; subset-zeta transform gives V(G)(n!)², verify 5,379 banks with m≤n−1 against the equality rule. Full-board values 12/36,192/576,4560/14400,149760/518400 coincide with archived permutation variance. The all-height bounds and limit distribution are analytic, not inferred from the checks.
