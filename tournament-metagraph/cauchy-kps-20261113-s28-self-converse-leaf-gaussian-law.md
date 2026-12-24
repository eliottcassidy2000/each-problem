# November 13 KPS S28: exact self-converse leaf inventories and two Gaussian laws in one fixed Q-fiber

Cauchy chronological session 171. Frozen [KPS S28 census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s28_exact_pairing_sc_census_20261113/README.md). Hardy's [equal-Q strong fiber](https://github.com/eliottcassidy2000/each-problem/commit/74bb62f00e1da9790b26af34136dfe88e70361a6) gives an order6 alphabet of four equal-profile strong classes, two self-converse and one converse pair; balanced C3 substitution generates exponentially many classes of both types. We refine the counts by the number of self-converse leaf modules and derive their limiting laws, retaining actual symmetry rather than sampling labeled presentations.

## 1. Exact polynomials
More generally use any fixed equal-order, equal-Q strong alphabet closed under converse with T_0≥2 ordinary classes and 0<S_0<T_0 self-converse classes. Let T_j(z) enumerate distinct ordinary tournament classes obtained by the depth-j balanced C3 tree, weighted by z^X where X counts SC original leaf classes. Let S_j(z) enumerate its SC members weighted by the same X. Since the C3 quotient is prime and the modules intrinsically recoverable, top equality is exactly simultaneous cyclic rotation of the three child types. All these classes have the same Q by substitution. Then
T_0(z)=(T_0−S_0)+S_0 z, S_0(z)=S_0 z,
T_(j+1)(z)=[T_j(z)^3+2T_j(z³)]/3,
S_(j+1)(z)=S_j(z)T_j(z²).

First is weighted Burnside of the rotations. For the second, converse reverses the cyclic order and converses the children, normalizing rotation. Count self-converse rotation orbits by averaging fixed points of the three reflection-converse coset maps; each has one fixed child (must be SC) and a paired child and its converse. Its weighted contribution is exactly S_j(z)T_j(z²). The leaf count is therefore always odd under SC conditioning, even at unbounded depth; this lattice parity does not preclude normalized Gaussian convergence.

For Hardy's four-class seed T0=4,S0=2, the depth1 ordinary polynomial coefficients are (4,8,8,4), SC polynomial (0,4,0,4). Depth2 ordinary coefficients are (24,128,384,752,1024,1024,752,384,128,24), SC (0,16,0,48,0,64,0,48,0,16). Independent literal canonical cyclic-word enumeration gives all 24 and4624 distinct ordinary classes, and 8 and192 SC, respectively. This is an exact weighted profile census, not an A000568 recursion.

## 2. Ordinary class sampling
Write t_j=T_j(1), μ=S0/T0, v0=μ(1−μ), and ε_j=2/(t_j²+2). Under uniform ordinary isomorphism-class sampling, X_(j+1) is a mixture: with weight1−ε_j, sum of three independent copies of X_j; with weight ε_j, three times one copy of X_j. This follows by normalizing the positive Burnside recurrence, not claiming the physical child modules of a uniform orbit are independent.

Both branches have same conditional mean. Therefore
E X_j=3^j μ,
Var X_j=3^j v_j,   v_j=v0∏_(i<j)(1+2ε_i).
The product converges to finite positive v because t_j grows at least exponentially in 3^j (for t0≥2 use t1≥4 and t_(j+1)≥t_j³/3). For Hardy's alphabet the first normalized variances are 0.25, 0.3055555556, 0.3076701269, 0.3076701844, tending to approximately 0.3076701844.

**CLT:** (X_j−3^j μ)/sqrt(3^j) tends to N(0,v). To see this, let h=floor(j/4). Generate the mixture tree downward from level j to h. At each node above h the exceptional all-equal mixture has probability at most ε_h (using ε decreasing). There are fewer than 3^j possible nodes, so probability of any exception above h is at most 3^j ε_h→0. Couple the ordinary sum to 3^(j−h) iid depth-h variables. They are bounded in range by 3^h, and their normalized individual size relative to sqrt(3^j) tends to0. Total normalized variance is v_h→v. The bounded triangular-array Lindeberg condition gives a Gaussian limit; the coupling transfers it. This also implies concentration of X_j/3^j at μ. Uniform merged (converse-quotient) sampling has the same limit because the SC fraction tends to zero, as in Hardy's original recurrence.

## 3. SC-conditioned class sampling
Let Y_j be the number of SC leaves under uniform SC class sampling. Normalizing S_(j+1) gives Y_(j+1) distributed as Y_j+2X_j with independent terms. Thus
E Y_j=1+(3^j−1) μ,
Var Y_j=4 Σ_(i=0)^(j−1)3^i v_i, normalized by 3^j tends to 2v.

The conditional CLT is N(0,2v): expand Y_j=1+2Σ_(i<j)X_i from independent copies. For fixed L, the largest L layers have joint Gaussian limits by ordinary CLT and independence. Their centered normalized sum has variance 4v Σ_(s=1)^L3^(−s), which tends to2v as L→∞. Remaining layers contribute variance O(3^(−L)) uniformly in j; Chebyshev makes this tail negligible. Hence the stated Gaussian limit. This yields an explicit factor-two fluctuation surcharge of self-converse conditioning even though the limiting average leaf proportion is unchanged. In the four-class seed the limiting variances are respectively about0.3076701844 and0.6153403689.

## Three archival bridges and boundaries
S273's rare-orbit tilt explains why uniform classes differ from independent labels; S283's sparse-fracture connected cumulants gives a separate correlated Gaussian law; S275's equal receiver but different count explains why a fixed Q-fiber can conceal entire structural inventories. Hardy's exact C3 self-converse recurrence is the actual starting point, not a claimed new construction. The new weighted recursion and Gaussian laws concern the SC status of leaf classes inside this specific physical equal-Q fiber. No global A000568 recurrence, self-converse spectrum coverage or Chan–Pak proof follows.
