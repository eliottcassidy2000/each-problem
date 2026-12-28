# C092 — Sharp coherence versus physical separation, with stability

Personally read transcript chunk 92 (lines 45501–46000). The passage contrasts integer sign information with XOR, proposes the circular mean/spread identity and barycentric forest, synchronizes octal/nonary clocks on 72, places signed Collatz on four rays, and identifies the switching/cycle exact sequence. We sharpen the circular spread model: its collective average alone misses collisions, but a prescribed physical minimum separation imposes an exact bound on coherence.

Use turns x_i in R/Z, i=1,...,n, n>=2. Let delta be a positive required minimum circular distance, delta<=1/n. Write alpha=n delta, Z_k=(1/n)sum exp(2pi i k x_i).

## Sharp first harmonic
For every delta-separated configuration,
|Z_1| <= sin(pi n delta)/(n sin(pi delta)).
Conversely n consecutively spaced points with gap delta, all centered on one chosen direction, attain the bound. If alpha<1, equality forces this arrangement up to rotating and permuting the names. At alpha=1 the configuration is necessarily the regular n-gon and the bound is zero.

Proof: place disjoint arcs of length delta centered on the points, and let E denote their union of measure alpha. Exactly
integral_E exp(2pi i t)dt = (sin(pi delta)/pi) sum_i exp(2pi i x_i).
Among all measurable sets of measure alpha the integral has maximum magnitude sin(pi alpha)/pi: rotate to its mean direction and select the alpha length where cos(2pi t) is largest. The unique maximizing set up to null sets is a single centered arc; disjoint arcs of equal length tile it only with consecutive centers. The desired result follows. This is not a probabilistic or equidistribution premise.

The source's collective mean/spread identity now yields a sharp lower bound on mean pair spread,
(1/n²)sum_(i<j)|z_i-z_j|² >= 1-[sin(pi n delta)/(n sin(pi delta))]².
The mean does not give a positive lower bound on minimum separation in general; the inequality is a sharp upper bound for the possible separation at a specified coherence. The ratio decreases strictly from 1 to 0 as delta increases from 0 to 1/n: its logarithmic derivative is pi[n cot(n pi delta)-cot(pi delta)]<0, since x cot x strictly decreases on (0,pi).

## Quantitative physical stability
For alpha<1, center I (a single arc of length alpha) at the direction of the integral over E, and set epsilon=|I\E|=|E\I|. Among all arrangements with this symmetric-difference measure, the least loss of projection removes epsilon from the two inner boundary strips and adds epsilon just outside the two boundaries. This follows directly by sorting the cosine values; they decrease with circular distance to that direction. The exact resulting bound is
sin(pi alpha)/pi - |integral_E exp(2pi it)dt|
>= (2 sin(pi alpha)/pi)(1-cos(pi epsilon)).
Indeed the removed integral is [sin(pi alpha)-sin(pi(alpha-epsilon))]/pi, and the added maximum is [sin(pi(alpha+epsilon))-sin(pi alpha)]/pi. Here epsilon<=min(alpha,1-alpha), so both arc shells exist. Equivalently
sin(pi alpha)-n sin(pi delta)|Z_1| >= 2 sin(pi alpha)(1-cos(pi epsilon)).
This makes almost-sharp coherence a quantitative statement about the actual arc union, not just a scalar error. It does not require the equality shell pattern itself be tileable by n delta-arcs.

## Higher Fourier read
For integer k>=1 with 0<k delta<1, the same argument uses cos(2pi k t). Its largest alpha-length set is the union of k equal arcs centered on the kth roots of unity (up to rotation); its integral equals sin(pi alpha)/pi because each arc contributes one kth of that amount. The disjoint-arc convolution gives
|Z_k| <= min(1, k sin(pi n delta)/(n sin(pi k delta))).
For 0<alpha<1, equality in the untruncated bound is attained if k|n (put n/k consecutive centers of spacing delta in each of the k maximizing arcs). Conversely equality in the cosine rearrangement requires the maximizing arc union, which can be tiled by delta-arcs only if k|n. Thus the charge is a genuinely marked divisibility constraint. If the bound exceeds 1, the nontrivial claim is only its untruncated inequality, not equality of the truncated bound.

## Replay and links
Enumerated 19,241 increasing placements on cyclic grids of size 4,...,14 with 2<=n<=6 and every feasible integer minimum gap d (delta=d/grid size), checking the first-harmonic bound. All pass. The proof is continuous and exact; the grid check used tolerance 1e-10 in evaluating sines.

Three archive lenses: [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [three-gap discretization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49763-L49767), [arc-count crossover](https://github.com/eliottcassidy2000/math/blob/478e52f6e4520b7a9dc3f04f4e123813e594f67e/05-knowledge/results/lrc14_arccount_crossover_opus_S168.out). Compare [Gauss's barycentric mixed correction](https://github.com/eliottcassidy2000/each-problem/commit/63242d7169fefb186cb9a977aa2b11ece500b868): a collective mean leaves an entire marked arrangement; herein the physical occupied arcs provide a sharp constraint and a stability witness. The argument concerns static phase arrangements. It does not prove that a prescribed velocity line intersects the separated region, and hence is not an unrestricted Lonely Runner theorem or a claim about actual psychological states.
