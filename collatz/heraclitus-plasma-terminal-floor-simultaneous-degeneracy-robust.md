# Plasma terminal floor: simultaneous exponent bank with sharp degree anti-concentration

Read [polynomial_samples.tex L1041–1300](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/polynomial_samples.tex#L1041-L1300) at the pinned source. This passage chooses observation intervals, spatial bins, terminal floors, finite count grids, time-margin/error ordering, and begins convergence for fixed grids. The source establishes terminal-floor stability for a fixed finite list of exponents using bounded density of the leading form. We give an explicit degree-sensitive variant when derivatives vanish, and make this particular floor test simultaneously valid for a subexponentially large exponent list, including data-dependent choices. This does not remove the other finite-grid and sparse-transfer conditions.

## Real polynomial arbitrary-target bound

Let L∈R[x_1,...,x_m] be nonconstant of total degree d, with U uniform in a fixed positive-volume bounded product box. For every Lebesgue measurable A⊂R of measure η,
    Pr(L(U)∈A) ≤ C_L min(1, η^(1/d))
(with the constant enlarged for large η). The exponent is sharp over degree-d polynomials: L=x_1^d in a box containing a one-sided interval from zero, A=[0,η].

This is the archimedean counterpart of [our sharp 2-adic degree bound](https://github.com/eliottcassidy2000/each-problem/commit/f9f8a99e5a31220426daf5990d103585a8db44aa). Choose a real direction v=(1,v₂,...,v_m) with nonzero top-form evaluation. Substitute x=v z₁+Σ_(j≥2)e_j z_j, an invertible determinant-one coordinate change. On every line fiber the polynomial f(z₁) has the same fixed nonzero leading coefficient a. The transformed box is bounded; its transverse projection has finite measure. It suffices to bound the one-dimensional fiber length without dividing by possibly tiny conditional fiber lengths.

For d=1 use the constant derivative. For d≥2, the d−1 complex roots α_i of f' have
    |f'(z)|=d|a| ∏ |z−α_i|.
Hence the real length of {|f'|≤s} is at most 2(d−1)(s/(d|a|))^(1/(d−1)); each root disk projects to an interval of at most twice its radius. On the good derivative set, the change-of-variables formula gives preimage length ≤d η/s, since a real value has at most d preimages (or split into the monotonicity intervals). Optimize s=η^((d−1)/d) and integrate the fiber bound over the bounded transverse projection. This proves the claim for arbitrary measurable A, not just an interval or a single root.

## Uniform periodic cuts and residue marks

For M≥1, L(U) has bounded range. The condition dist(ML(U),Z)≤η corresponds to a union of intervals in that range of total measure O_L(η), uniformly in M. Thus
    Pr(dist(ML(U),Z)≤η) ≤ C_L η^(1/d).
This remains true at critical points of L; no derivative lower bound or bounded pushforward density is required.

For any residue subset A⊂Z/2^r, the event floor(M L(U)) mod 2^r∈A corresponds to a target union of measure O_L(|A|(2^(-r)+M^(-1))). Therefore
    Pr(floor(M L(U)) mod 2^r∈A) 
      ≤ C_L min(1, [|A|(2^(-r)+M^(-1))]^(1/d)).
In particular 2^r≤M gives sharp-degree domination in terms of the uniform residue mass. This is weaker than bounded linear density where the derivative is already bounded below, but applies uniformly on the original box even across critical points.

## Simultaneous terminal exponents

Use the source notation: N=log₂ X, residual terminal log height h_D=δN+O(1), b>δ the spatial-bin exponent, and g_*>δ the lower-monomial weight gap. Let the possible integer exponents j lie in |j|≤J(X)=o(N); this includes all O(sqrt N) count exponents, not merely a fixed grid. Set M_j=2^h_D 3^j=X^(δ+o(1)) uniformly. The real leading argument varies within one normalized bin by O(X^(δ−b+o(1))) because a fixed polynomial is Lipschitz on the compact box. Lower weight terms in the anchor contribute O(X^(δ−g_*+o(1))) uniformly. Put κ=min(b−δ,g_*−δ)>0. Choose a guard width η=X^(−κ+o(1)) large enough for both errors and the additional within-bin variation, with the o(1) absorbing the sublinear exponent range and constants.

A bin in which the leading floor might change, or the lower terms could change that floor, lies entirely in an enlarged integer-proximity guard (increase η by a fixed factor). Each candidate exponent has guard mass O(X^(−κ/d+o(1))). There are at most 2J+1=X^o(1) candidates. Thus the combined bad-bin mass for **all** exponents at once is O(X^(−κ/d+o(1))). Transfer to the lattice box costs the source's bin boundary and lattice coupling errors O(Σ_j X^(b−w_j)+Σ_j X^(−w_j)), independent of the chosen terminal exponent. The same argument sums over finitely many fixed polynomials, using the largest degree.

On the complement, a terminal exponent selected after viewing arbitrary previous data has a correctly reconstructed floor, because every permitted exponent has the property simultaneously. In particular no conditioning assumption on the selected exponent is needed for this floor guard. This strengthens only the spatial floor part of the source comparison, not its delayed coalescence/label approximation or the arithmetic equidistribution of a growing monomial-word bank.

Three archive lenses: [Fueter–Pólya cusp valuations](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/05-knowledge/results/fueter_polya_cusp_obstructions_20261209/README.md) distinguish critical directions; [physical pointed phase windows](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) preserve named boundaries; [successive refinement](https://github.com/eliottcassidy2000/math/commit/958dba285f95095ac1c3f82595411bd2377d2c5d) distinguishes prior chosen marks from unobserved data. The [online finite comparison renewal](https://github.com/eliottcassidy2000/each-problem/commit/3eda8fe2c26c31cb3dd3c84d23f114522d4ae10f) gives a complementary growing number of conditional count registers, whereas this theorem only guards terminal floors. No proof of Collatz is asserted.
