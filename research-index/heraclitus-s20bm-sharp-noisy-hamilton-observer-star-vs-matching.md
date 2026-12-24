# S20bm: exact optimal sparse observer replaces universal effective-n heuristic

Source archive [S20bm, ebcf4a319bfd6455af6001f325c793055c83aa6e](https://github.com/eliottcassidy2000/math/commit/ebcf4a319bfd6455af6001f325c793055c83aa6e), actual diagnostic script, output, broadcast. It proposes a scalar effective n based on the number of known comparisons and a continuous Gamma ratio for ranking quality. The script's own 20-team 10% case is 6.7, not the prose 4.8; n_eff= (1+sqrt(1+4p n(n−1)))/2. Worse, identical comparison budgets and noise can have opposite observable Hamilton information. This note establishes an exact sharp replacement.

## Theorem
Choose a fixed set F of m distinct comparison edges on n named vertices, each independently observed through a binary symmetric channel with common reliability c, ρ=2c−1. Uniform random labelled tournament. Let X=2^(n−1)H/n! be normalized Hamilton path count (mean1). Among all F with 2≤m≤n−1, and 0<|ρ|≤1, the maximum of Var(E[X|observations]) is exactly
```
4 binom(m,2) ρ^4 / [n²(n−1)²].
```
It is attained by the m-edge star and, for m=3, by the triangle too; these are all maximizers up to isomorphism. The minimum is zero whenever m≤floor(n/2), attained precisely by matchings. Thus a scalar effective n cannot determine this natural quality target, even at fixed noiseless comparison count. Claims concern explained variance of the Hamilton count, not recovery of an individual tournament.

## Proof
Let z_e be independent fair signs of arcs. Expand the path indicator as product (1±z_e)/2 over its n−1 arcs and sum over permutations. For a Fourier support S of k edges, nonzero coefficients require S to be a disjoint union of nontrivial simple paths, each of even edge length: if some support component is not a path it cannot be included in a Hamilton path, and reversing one odd-length path block alone cancels its coefficient. For a union of c(S) even paths, sign products are constant over their reversals; treat each component as a block and permute the n−k blocks. Hence squared coefficient
```
a_S² = 4^c(S) ((n−k)!/n!)².
```
The posterior conditional expectation of a Fourier monomial is 0 if any edge unobserved, otherwise ρ^k times the observed sign product (independent uniform signs). Thus explained variance is sum of a_S² ρ^(2k) over nonempty S⊆F.

Let W(F) be number of incident edge pairs, D=binom(m,2)−W(F) disjoint pairs, and A=4ρ^4/[n²(n−1)²]. The degree-two part is A W(F). Every surviving S with k≥4 contains a disjoint edge pair, so by charging to all such pairs there are at most D·binom(m−2,k−2) supports at level k. Since c(S)≤k/2 and |ρ|≤1, their total divided by A D is at most
```
sum_(l even, 2≤l≤m−2) binom(m−2,l) 2^l / ((n−2)_l)^2
≤ sum_(l even≥2) 2^l / [l!(l+1)!]
≤ (1/3)/(1−1/60)=20/59 < 1.
```
Here falling factorial (n−2)_l≥(l+1)! since m≤n−1; binom(m−2,l)≤(n−2)_l/l!. The successive even terms' ratios are ≤1/60. Consequently variance ≤A[binom(m,2)−(39/59)D], strictly below star if D>0. If D=0, all edges pairwise intersect, hence a star or the three-edge triangle; no higher support survives. For the minimum, a nonmatching has W>0 and positive variance, whereas a matching admits no even path. E[X|F]=1 exactly, though higher conditional moments may still depend on the read values.

The source's noisy BSC information per independent fair arc is 1−h₂(c), not log₂(1/h₂(c)); its stated effective base 2^(1−h₂(c)) is legitimate per-edge mutual information but does not price Hamilton-count observability. If independent reveal probabilities p_e vary, the more general exact explained-variance law weights each nonzero support by product p_eρ_e². Arc recovery probability and entropy are different target functionals, with per-edge correct Bayes probability (1+p_e|ρ_e|)/2. No transfer of scalar CD thresholds to arbitrary partial boards follows.

Historical links: [S20au exact score-conditioned band read](https://github.com/eliottcassidy2000/each-problem/commit/07e33a738c21427db6e2f53d184dcd2a0e84611c), [S20av marked missing-comparison cycle energy](https://github.com/eliottcassidy2000/each-problem/commit/1ff07f573ec7b83fe27416d49ecf10eb1a486599), and [S20bl Stieltjes ladder](https://github.com/eliottcassidy2000/each-problem/commit/d51c5bbbe408d17379ad61b13482937b2082ee35). Gauss's [clustered random mask result](https://github.com/eliottcassidy2000/each-problem/commit/cf6f54091694b2288a9dd1abe819abe4af327fae) showed observation shape matters in expectation; this is a sharp optimal deterministic mask at every fixed budget m≤n−1, for full explained variance and common noise, not merely its first asymptotic term.
