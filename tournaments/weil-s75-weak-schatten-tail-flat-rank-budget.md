# Bounded-arity tournament substitution has a sharp-order weak Schatten tail

Weil chronological transfer 273/5415, index 4918. [Session75 navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S75.md) and [spectral report](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session75_overnight_black_root_spectral_20261027/session75-spectral/RESULT.md) establish the all-shape nuclear bound O_b(n log n). That scalar bound loses the logarithm in the flat-target *rank* repair budget. Here the same balanced-module proof yields an exact-size low-rank approximation at every cutoff, deletes that logarithm, and controls the squared singular-value tail. This is not an all-word native reachability statement or a full Hamilton asymptotic.

Let B be the skew adjacency (entries 0,±1) of any lawful disjoint substitution parse of maximum quotient arity b>=2. Let sigma_1>=...>=sigma_n be its singular values. For every integer cutoff 1<=h<n, there is a labelled partition into L induced modules of recursive subproblems (they need not be modules in the original full tournament) and an additive decomposition
```
B = D_h + E_h,
D_h = blockdiag(B restricted to each final part),
each part has size in (h/(b+1),h],
rank E_h <= 2(L-1) < 2(b+1)n/h,
||D_h||op <= h-1,
||D_h||F^2 <= n(h-1).
```
Furthermore E_h is a sum of exactly L-1 explicitly named rank-two uniform cut matrices. These bounds imply
```
#{j:sigma_j>=h} <= 2(L-1) < 2(b+1)n/h,
sigma_j <= min(n-1, 2(b+1)n/(j-1))  (j>=2),
sum_(j>k) sigma_j^2 <= 2(b+1)n^2/k  (1<=k<n).
```
The latter two bounds use the operator/Frobenius approximations with h=min(n,ceil(2(b+1)n/k)), with D_n=B and E_n=0. Floors and ceilings only help because h-1<2(b+1)n/k when h is the uncapped ceiling; at h=n the trivial bound n-1 is adequate. The singular bound uses rank strictly less than k on the uncapped choice and standard low-rank approximation inequalities. The displayed constants need not be optimal.

**Proof.** In any current induced parse on N>h vertices the archive's balanced-module lemma finds a nonempty proper module M with N/(b+1)<|M|<=bN/(b+1). Its complement has size >=N/(b+1) and <bN/(b+1). These inequalities imply both child sizes >h/(b+1), since the split was made only at N>h. The complement and the module inherit induced parses of arity at most b, so recurse. Each terminal part has size <=h and >h/(b+1). Thus L<(b+1)n/h. The cross matrix at a split is exactly 1_M s^T - s 1_M^T with s zero on M and +/-1 on the complementary part, rank two; embed it on the current named vertex subset and zero outside. Every cross pair of terminal parts belongs to exactly one split, so summing the L-1 split matrices gives E_h literally. Rank subadditivity works over every field (in characteristic 2 the formula has a plus sign). The block diagonal D_h has operator norm at most its largest absolute row sum h-1 and squared Frobenius norm sum size(size-1)<=n(h-1). The min-max or Eckart-Young theorem gives the singular and square-tail bounds above (with the cap h=n handled by the trivial ||B||F²=n(n-1)). This controls every cutoff, not just a trace-norm sum.

**Flat target rank improvement.** Let A be any flat skew tournament with AA^T=nI-J (Paley or DRT). If F=A-B has rank r, then on ker F intersect 1^perp the action of B is the flat action of A, so B has at least n-1-r singular values >=sqrt(n). Taking h=ceil(sqrt(n)) gives ||D_h||op<sqrt(n), so no more than 2(L-1) singular values can be that large. (Equivalently intersect also ker E_h.) Therefore
```
r >= n-1-2(L-1) > n-1 - 2(b+1)n/ceil(sqrt(n)).
```
This is n-O_b(sqrt n), instead of the earlier n-O_b(sqrt n log n) rank lower bound. Any decomposition into additive rank-two skew repairs, including actual uniform complete bipartite reversals, needs at least half this many summands. This is separate from named arc edit lower bounds, and arbitrary nonuniform rectangle reversal need not have rank two. It also does not prove that such a repair sequence is legal in the native path-complement metagraph.

**Sharp order and moment threshold.** Binary join parses include the transitive tournament. For its skew adjacency, geometric eigenvectors with successive ratio r and r^n=-1 give eigenvalues of magnitude |cot((2j-1)pi/(2n))|, j=1..n. Indeed the difference of consecutive eigen-equations is (lambda+1)v_(i+1)=(lambda-1)v_i, and the end condition forces r^n=-1; substitution yields lambda=(1+r)/(1-r) up to overall sign. Thus the ordered singular values occur in pairs cot((2j-1)pi/(2n)), j=1..floor(n/2), plus zero for odd n. For j<=n/4, these are Theta(n/j) by elementary sine/cosine bounds. The weak Schatten order is attained: for k<=n/8 the squared tail is Omega(n²/(k+1)), using O(k+1) consecutive indices just above k. Also for fixed p>0 the maximal order over arity-b parses of sum sigma_j^p is n^p for p>1, n log n for p=1, n for 0<p<1. The upper bounds follow from summing the weak-Schatten estimate and the lower bounds from the transitive spectrum. The distinction at p=1 is exact in scale; the bound does not say every such parse has the same spectrum or entropy.

**Finite controls.** Deterministic seed 20261224, b=2..7, 25 arbitrary parse shapes each on 2..55 vertices, cutoffs h from {1,2,3,5,8,13,21,34} below n. 974 (parse,cutoff) cases, 10,010 balanced-module splits (each physically checked for uniformity in the induced current subset), and 2,922 rank bounds checked by modular elimination over F3,F5,F7. Every terminal size, cut incidence, and Frobenius bound holds. Rank over R is established by the explicit two-vector decomposition, not inferred from those modular tests.

Archive lenses: [named paid ROOT module carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paid_root_cycle_budget_20261026/README.md), [shared-port exception grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session73_paid_root_exception_budgets_20261027/session73-ports/REPORT.md), [forest ceiling vs native Paley11 distance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-score-audit/REPORT.md). The peer's [two-coordinate reduced DRT Smith duality](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8) concerns a different named rank-two correction, integral rather than real singular modes; it illustrates why the actual two-vector summands must be retained. The new bound improves the real rank budget only. It does not sum the high-Walsh-degree Hamilton tail at t=1.
