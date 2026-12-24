# Both relabeling extremes are independent, with unconditioned Gaussian endpoint scores

2026-12-24, transfer 6111. [Source closest-transposition Poisson process](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_nearest_relabel_poisson_gumbel_20261210/README.md). The following extension uses the source's elementary moderate-deviation and overlap estimate, not a new statement on metagraph mixing or rare extremal tournaments.

On a uniform labeled tournament let Y_ij=(n-1-D_ij)/sqrt(n-2), N=binom(n,2), a_N the normal upper quantile of tail 1/N. For sigma=+ or -, define Z^sigma_ij=a_N(sigma Y_ij-a_N). Mark the centered signed scores S_i=sum_{v≠i} xi_iv, normalized by sqrt(n-1). Then on bounded extreme windows the two marked point processes converge jointly to **independent** Poisson processes, each of intensity
[
2\,dx\,dy\,e^{-z}dz\,\phi(s)ds\,\phi(t)dt,
\qquad 0<x<y<1,
]
where phi is the standard normal density. Scores are those of the actual original endpoints, not separately resampled. Each sign has limiting standard Gumbel maximum. With high probability all finitely many near-extreme transpositions of either sign are vertex-disjoint, collectively.

In particular the closest and farthest *transposition* distances fluctuate independently on the common extreme scale, despite the tournament's global score sum being exactly zero. The endpoint scores of the closest transposition are asymptotically independent standard Gaussians and independent of its extreme height and label positions. The closest nonidentity relabeling-or-converse reduction is as in the source; we do not assert that the farthest transposition is globally farthest among all permutations.

## Proof
For a fixed pair i,j and an outside vertex v, write X_v=xi_iv,Y_v=xi_jv,U_v=X_vY_v. The bits X_v,Y_v are independent fair signs; the U_v are independent fair signs and independent of all X_v. The raw similarity is sum_v U_v. Conditional on the U vector, the outside score sums satisfy
[
S_i+S_j=2\sum_{U_v=+1}X_v+O(1),\quad
S_i-S_j=2\sum_{U_v=-1}X_v+O(1).
]
These two sums are independent given U. The O(1) terms are the excluded signed arc contributions (and any fixed set of other endpoints). On a bounded extreme interval of either sign, sum U=O(sqrt(n log n)); hence both subpopulation sizes are n/2+O(sqrt(n log n)). By the elementary Rademacher CLT applied to each independently, the normalized score pair converges to independent standard normals after the orthogonal sum/difference transform. This convergence is uniform over these U vectors: the only parameters are subpopulation sizes, both asymptotic to n/2. Thus restricting a pair to a fixed extreme interval and a continuity set of scores multiplies its extreme probability by the product Gaussian mass plus o(1). Unbounded upper tails follow by cutting at large z, since the source supplies uniform tightness of the extreme process.

For an ordered tuple of vertex-disjoint transpositions of either sign, condition on all arcs on the participating endpoints. Outside signs belonging to different pairs are disjoint independent random variables. The conditioned internal arcs shift raw similarities and scores by O(k); at extreme scale their shifts tend to zero and the elementary relative moderate-deviation tail estimate from the source remains unchanged. Apply the previous argument independently to each pair. This proves the product asymptotic for all disjoint tuples with score marks.

If a tuple has overlapping endpoints, remove them from all sums. For one outside v let W_v=sum_e sigma_e xi_{iv}xi_{jv}, over the k distinct marked pair edges. The pair products remain orthogonal regardless of the fixed coefficient signs, so E W_v=0, Var W_v=k and |W_v|<=k. The source's exponential Markov estimate applied to this signed sum yields O_k(N^(-k)(log N)^(k/2)) for the joint event of all signed extremes. Score restrictions can only reduce that probability. There are O_k(n^{2k-1}) overlapping tuples. If the tuple contains the same pair with opposite signs, simultaneous fixed extreme lower bounds are impossible for all large n. Consequently overlapping terms vanish in all mixed factorial moments. The disjoint terms have independent Poisson limits across signs, labels, heights and score ranges. Identification of the Poisson processes by factorial moments proves the theorem.

## Consequences and additional observable
If G_+,G_- are independent standard Gumbels, the closest and farthest transposition distances are respectively
n−1−sqrt(n−2)(a_N+G_+/a_N+o_P(1/a_N))
and
n−1+sqrt(n−2)(a_N+G_-/a_N+o_P(1/a_N)).
Thus the normalized centered span converges to G_++G_-, while the centered midpoint converges to (G_-−G_+)/2. The latter has a scaled logistic law, since independent standard Gumbels can be represented by negative logs of independent mean-one exponentials and their ratio has CDF x/(1+x). The span and midpoint need not be independent. The marked scores on the finitely many top extremes are independent normals despite the exact finite global score constraint.

Three archive lenses: [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [folded Walsh dependence](https://github.com/eliottcassidy2000/math/commit/f093e3363eadf5ef3d3c98f0517e1b64a0390477), [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). The [peer tiling triangle CLT](https://github.com/eliottcassidy2000/each-problem/commit/7cb022aaa4f0eb3958957c5ca832fd2c10227339) similarly retains the score incidence register. Here the endpoint score condition does not affect the leading transposition extreme intensity, although cycle-dependent overlaps are not independent at finite n. This is a typical random-tournament theorem, not a Hamilton extremum or deterministic metagraph metric classification.
