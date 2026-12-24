# S266: fixed-count multiplicity fibers have an explicit simplex limit

Status: all-order asymptotic deduction from the inherited exact core inventory formula, not a new inventory census. Applies to every fixed attainable h>1.

Source [S266 growth compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/fibers/PROOF.md). A tournament fixed H=h has a unique ordered word W of nontrivial strong cores, with k letters of total size s and k+1 singleton gaps of sum n−s. At fixed h the word catalog is finite. Define weight w(W)=1 for ordinary isomorphism classes, and w(W)=∏ |Aut(C_i)|^-1 for uniformly sampled labeled tournaments of a fixed order. Let r be maximal k and B=Σ_(k=r)w(W)>0.

## Theorem: joint word/gap limit
For uniform ordinary T at order n with H=h, or uniform labeled T with H=h (then forgetting labels), its word is asymptotically supported on k=r. For each maximal word its probability tends to w(W)/B, with O_h(1/n) error for the entire finite word distribution. Conditional on that word, the singleton gap vector divided by n converges to Dirichlet(1,...,1) on the r-dimensional simplex, independently of the word in the joint limit. The r core locations asymptotically are the r ordered independent uniform points of [0,1].

Proof: word W contributes w(W) binom(n−s+k,k) by the archived formula; for k=r this is w(W)n^r/r!·(1+O_h(1/n)), while all shorter words together have O_h(n^(r−1)) mass. Therefore the finite word distribution converges in total variation to the stated weights, and shorter words vanish. For fixed W the gap compositions are uniform because each has exactly the same automorphism weight. Stars and bars identifies a uniform composition with r uniformly chosen distinct separator positions in {1,...,n−s+r}. Couple these with r iid uniforms discretized onto that lattice: probability of a collision is ≤binom(r,2)/(n−s+r). Conditional on no collision, the sorted positions have exactly the without-replacement distribution. The normalized gaps differ from the continuous spacings by O_h(1/n) under this coupling, and all coordinates are bounded. Thus bounded Lipschitz observables have O_h(1/n) error. The spacings are Dirichlet with all parameters 1 (equivalently, constant density r! on the coordinate simplex). No total-variation claim is made between discrete and continuous gap laws.

For h=63 the two inherited strong cores of order8 force r=1: two words equiprobable in either ordinary or labeled channel since both asymmetric. The first core's normalized position is uniform; no class can carry two nontrivial cores at that h. For h=3969 the archive's maximal r=5 yields a five-core uniform-location limit rather than the two-core picture from 63².

## Cumulative sampling is different
Uniform *ordinary* classes across orders 1,...,N, still fixed h, add an unused slack gap g_(k+1)=N−n. For each W with size s, all k+2 nonnegative coordinates sum to N−s. Thus the word contributes w(W) binom(N−s+k+1,k+1), and the same argument gives the same limiting maximal-word mixture. Now the normalized gap vector including slack has Dirichlet(1,...,1) with r+2 coordinates.

Consequently n/N→Beta(r+1,1), with CDF t^(r+1), mean (r+1)/(r+2). The normalized relative positions within the actual occupied size are independent of this size fraction in the limit: change variables from the first r+1 coordinates of the uniform simplex to their sum x and the r-dimensional proportions. Jacobian x^r gives density (r+1)x^r times uniform simplex density. In particular for h63 mean size fraction 2/3, and for h3969 mean 6/7.

By contrast uniform *labeled* tournaments across orders ≤N means the literal counts n!W_n(h), where W_n is the weighted ordinary polynomial of the source and each order has a fixed label set. For fixed nonnegative d, the probability N−n=d is
    N^(−d)(1+O_h,d(1/N)).
Indeed W_(N-d)/W_N=1+O_h,d(1/N), while W_n is nondecreasing by the positive core formula. The normalized cumulative sum divided by N!W_N is 1+O(1/N) since Σ_{j=1}^{N}(N−j)!/N!=O(1/N) (first floor(N/2) terms bounded by (2/N)^j; remaining are at most N(2/N)^floor(N/2)). Thus n/N→1 and P(n<N)~1/N. Same fixed-h scalar count, radically different order law.

## Converse quotient effect
For a self-converse word the core sequence is reflected and conversed and its gaps satisfy g_i=g_(k−i). There are floor(k/2)+1 independent nonnegative variables, with total sum a weighted linear constraint of coefficients 1 and 2 (all 2 if k odd). Thus there are O_h(n^floor(k/2)) allowed symmetric gap assignments. Summing over the finite core-word catalog gives S_n(h)=O_h(n^floor(r/2)). Since A_n~Bn^r/r!, the fraction of self-converse ordinary classes is O_h(n^−ceil(r/2)).

Therefore sampling a uniform converse-merged class at order n and selecting one of its one or two orientations uniformly differs by O_h(n^−ceil(r/2)) in total variation from uniform ordinary classes. The same simplex limit applies after an impartial orientation choice; forgetting direction preserves the resulting quotient law. This does not distinguish all internal rooted interfaces, and says nothing about the relative sizes of self-converse classes as h itself grows.

## Three randomly sampled archive lenses and peer
- [S218 carry/base grouping](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S218.md): equal scalar arithmetic can hide different preimage structures; fixed H here loses the whole ordered core word and padding coordinates.
- [S237 minimal modular tail memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S237.md): the tail retains exact endpoint sidecars, whereas the scaled gap limit deliberately forgets individual singleton labels.
- [S167 honeycomb return/cover](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S167.md): repeated positions in finite covering states are different from the continuous distribution after forgetting labels.
- Peer [Hardy's rooted carousel kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0) separates spectators from a bounded active core. Here the asymptotic spectator gaps are explicit and the maximum number of paid strong cores controls the dimension.

No empirical fits used: the limits follow from exact binomial counting. Neither h-growing uniformity, frequency of arbitrary H under unrestricted random tournaments, nor Chan–Pak existence is concluded. Next: how fast may h=h(n) grow while retaining a simplex law, given the bound s−k≤3 log_5 h and unknown weighted mass ratios between adjacent core lengths?
