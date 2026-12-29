# S27 — sharp metagraph cutoff and exact seven-site spectral floor

Transfer 324/5399, named index 2606; source [mac-mini S27](https://github.com/eliottcassidy2000/math/commit/a86b99f92383631a68ba378c4b4142ffcd143180). The archive uses group Fourier averaging as a template for the LRC cyclotomic gap. We can now answer a genuinely new mixing question for that exact metagraph: [the peer's relaxation/mixing audit](https://github.com/eliottcassidy2000/each-problem/commit/5755f3274132bceef25d0f88e406bfa9c2927f9b) bounded actual TV mixing between D and D log D. The sharp cutoff is at **(3/8)D log n**, window O(D), and even the worst chi-square profile has an exact limit.

## Theorem (discrete, nonlazy single-arc walk)

Let D=binom(n,2). At each step flip a uniformly chosen arc in a tournament and forget vertex labels, retaining the actual transition multiplicities. Stationary law is the uniform labelled-tournament pushforward, not the uniform distribution on isomorphism classes. Let t=floor((3/8)D log n+cD) for fixed real c. Then
[
\lim_{n\to\infty}\sup_T\chi^2(P^t(T,\cdot),\pi)
=\exp(e^{-8c}/18)-1.
]
The transitive start attains this limit. In TV there is a cutoff at (3/8)D log n with O(D) window: lim_{c→∞} limsup_n maxTV at +cD=0, and lim_{c→∞} liminf_n maxTV at -cD=1. Hence for each fixed 0<epsilon<1, t_mix(epsilon)=(3/8)D log n+O_epsilon(D). Logs natural. This is not a statement about the simple unweighted metagraph or the H-weighted chord-complement walk.

### 1. Walsh support after relabeling

Lift the initial class to a uniformly chosen relabeling of T. The chi-square divergence from uniform on the cube equals that on classes, and Parseval gives the sum of squared Walsh coefficients times (1-2k/D)^(2t), k the support size. Each coefficient has absolute value <=1. A nonzero support cannot contain an isolated edge component: transposing its endpoints fixes that support and changes the character sign. Dually the complement support cannot have two isolated vertices: their transposition fixes every complement coordinate and changes the full-edge Walsh sign, which transforms by permutation sign. Thus high degrees k>D/2 require D-k>=(n-1)/2.

For k<=D/2, put p=exp(-4t/D)=n^(-3/2)e^(-4c)(1+o(1)). The squared eigenvalue power is <=p^k. For high degrees, use p^(D-k) and the last complement restriction. Their total is at most sum_{j>=(n-1)/2} binom(D,j)p^j=o(1), because Dp=O(sqrt n) and binom(D,j)p^j<=(eDp/j)^j. This handles the negative-eigenvalue side without making the discrete chain lazy.

### 2. The sparse connected-support estimate

Let Z_s count the total p^|E| weight of connected simple support graphs on s named vertices inside [n]. For s>=3 every graph has a spanning tree, so
[
Z_s\le \binom ns s^{s-2}p^{s-1}(1+p)^{\binom{s}{2}-(s-1)} .
]
For s>=4 the sum is O(n(np)^3)=o(1): use s^{s-2}/s!<=e^s, exp(p s²/2)<=exp(p n s/2), and sum a geometric series with ratio O(np)=O(n^-1/2). The connected three-vertex contribution consists of 3 binom(n,3) wedges of weight p² and binom(n,3) triangles of weight p³. Triangles contribute o(1); wedges tend to e^-8c/2. Dropping disjointness of components bounds the total weight of any support with no single-edge components by exp(sum_{s>=3}Z_s); the weight of all supports containing a component other than a wedge is o(1) by marking that component. The tail of r wedge components beyond a fixed R is bounded by sum_{r>R}(3 binom(n,3)p²)^r/r!, uniformly. Thus only fixed disjoint wedge collections matter, with a summable tail.

### 3. Exact limiting coefficient weights

For a named wedge use signs of the two outgoing arcs at its center. Its averaged coefficient under relabeling is
[
\mu(T)=\frac{W(T)}{3\binom n3},\quad W(T)=\sum_{\rm wedges}x_{ij}x_{ik}
=\binom n3-4c_3(T)=\tfrac12(\sum_i s_i^2-n(n-1)),
]
where s_i is the centered skew score. Hence -1/(n-2)<=mu<=1/3, and equality mu=1/3 holds for the transitive board. For r disjoint named wedges, the averaged coefficient differs from mu^r by O_r(1/n), uniformly in T: sample r independent ordered triples, then condition on all 3r labels being distinct. The exceptional sampling probability is O(r²/n). Signs from a fixed orientation gauge do not affect squared coefficients. On the transitive board the internal relative orders of disjoint triples are already independent, giving coefficient magnitude exactly 3^-r.

There are (n)_{3r}/(2^r r!) disjoint r-wedge supports. For fixed r, the squared discrete eigenvalue power at degree 2r is asymptotic to p^{2r} since t/D²→0. Thus the maximal fixed-r contribution tends to (e^-8c/18)^r/r!, attained on the same transitive start for every r. Section 2 supplies the uniform summable tail, proving the asserted chi-square limit, not just an upper bound.

### 4. TV lower cutoff

Under stationarity W has zero mean and variance exactly w=3 binom(n,3), by orthogonality of its wedge characters. On a transitive start W_0=binom(n,3). Under the discrete walk E W_t=lambda_2^t W_0, lambda_j=1-2j/D. At t=(3/8)D log n-cD, this is asymptotic to (n^{3/2}/6)e^{4c}. For fixed c, variance is O(n³) with an absolute asymptotic bound: identical wedges contribute at most w; ordered distinct wedges with a shared edge number O(n^4) and covariance magnitude <=lambda_2^t+lambda_2^{2t}; disjoint edge supports number O(n^6) and covariance magnitude |lambda_4^t-lambda_2^{2t}|. The latter is at most (16t/D²)(lambda_2²)^{t-1} because lambda_2²-lambda_4=16/D². The two off-diagonal totals are O_c(n^{5/2}) and O_c(n log n), respectively. This follows by multiplying the characters; any initial signs have absolute value one. Chebyshev at half the nonstationary mean now distinguishes the distributions with TV>=1-O(e^-8c) asymptotically. The upper cutoff is Cauchy-Schwarz from chi-square. Therefore the lower/upper window matches, despite the inverse gap alone giving only D/4.

Finite independent replay: Walsh transform of the transitive labeling-orbit measure through n=7 checked all 636891 nonzero nonconstant coefficients for both support restrictions; zero violations. This is a proof check, not the basis of the asymptotic.

## Exact Z7 Gram spectrum classification

For S subset Z7, the circulant autocorrelation eigenvalues are |sum_{x in S} zeta^{kx}|². Multipliers permute eigenvalues only within affine subset orbits. For nonempty proper S none of the six nontrivial eigenvalues is zero, since a rational polynomial of degree at most 6 vanishing at primitive zeta must be a multiple of Phi7, which would require S empty or full.

Up to complement, classify k=|S|<=3. Singleton: all six nontrivial eigenvalues 1. Pair: exactly the multiset 2+2cos(2pi j/7), j=1,2,3 each repeated twice, minimum 2-2cos(pi/7)=0.19806... . Triple: 21 arithmetic progressions (7 centers ×3 opposite-difference pairs, with unique center), 14 non-AP triples. A repeated directed difference in a triple would make it AP. Thus each non-AP triple is a (7,3,1) difference set, with all nontrivial eigenvalues 2. AP acf has a(0)=3,a(±d)=2,a(±2d)=1,a(±3d)=0. Its three distinct eigenvalues (1+2cos(2pi j/7))² are roots of x³-6x²+5x-1, each duplicated. This polynomial follows by substituting z=2cos(2pi j/7), which satisfies z³+z²-2z-1=0, then squaring 1+z. Smallest root ~0.308. Complement preserves nonzero-frequency eigenvalues exactly. Verified all 126 nonempty proper masks via integral autocorrelation, counts 7,21,21+14,21+14,21,7.

Hence Fano maximizes the gap at cardinality three or four, while the uniform minimum over all nonempty proper masks is the pair gap ~0.19806. The ratio of best to worst is a genuine geometric distinction under the same transitive carrier. This does not identify rho_j of the physical LRC descent with a binary-mask Gram, and it cannot give a positive bound for empty/full or for arbitrary real weights.

## Source links

- [Klein S7b transitivity proposal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3566-descended-core-is-Z7-transitive-rho-j-is-cyclotomic-collapse.md): fixing an orbit does not imply all masks have one gap.
- [Mac-mini S14 28 / octonion apex](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3547-twentyeight-octonion-heegner-confluence-of-lrc14.md): Fano is exactly the flat triple difference-set branch.
- [Klein S3 spectral toolkit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/metagraph-spectral-toolkit-and-the-level-2-obstruction.md): cyclicity is the degree-two Fiedler mode. The cutoff analysis adds full signed support bounds, not merely the eigenvalue.
- [Peer graded signed mixing audit](https://github.com/eliottcassidy2000/each-problem/commit/5755f3274132bceef25d0f88e406bfa9c2927f9b): the sharp window and chi-square profile now answer the actual worst-start mixing question.

Neither result proves a physical LRC floor or a Hamilton-height coverage theorem.
