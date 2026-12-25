# Partial rankings with identical comparison degrees: cycle spectrum and exact entropy gap

Transfer 648/5413, chronological index 384, [Kind-Pasteur S116g4](https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915). The archived confidence prototype multiplies direct coverage by transitive-triple fraction. It is not a calibrated confidence measure: a directed four-cycle with no diagonals has no directed triangles, yet no consistent total order; a known directed chain of n−1 edges uniquely determines a ranking despite vanishing coverage as n grows. A star of n−1 comparisons with one item above all others leaves (n−1)! rankings, at identical direct coverage. The archive's own examples have more purported partial bits than log2(n!). A known true ranking can be certified by n−1 adjacent comparisons, but discovery of an arbitrary total order requires at least ceil(log2(n!)) comparisons in the worst case. A fixed no-feedback comparison schedule must include every unordered pair: if a pair is missing, two total orders differing only by swapping those adjacent names have identical observed answers. Under even one adversarial lie and no repeat of a physical comparison, exact arbitrary ranking recovery is impossible even with all pairs, since these two total orders differ in just one answer. The claimed sports percentage and medical trial design are not established by these toy combinatorics.

We replace the prototype with a rigorous ranking entropy in the narrow noiseless consistent model, and a nontrivial graph family on which even all named comparison degrees and closure density fail to determine it.

## Equal degrees, different posterior

Assume a uniform prior on the n! strict total orders and truthful pair comparisons. If the observed directed graph is acyclic, its transitive closure is a poset P. The posterior is uniform on the e(P) linear extensions. Its entropy is log2 e(P), and the accumulated information is log2(n!/e(P)). A directed cycle makes the noiseless model impossible; a complete tournament Hamilton path count is not a count of consistent total orders. For a new pair, expected information equals binary entropy of the actual conditional orientation probability computed over linear extensions, not an estimate from the number of incident triangles.

Take 2m vertices divided into lower shore X and upper shore Y of size m each. Every observed comparison is x<y on a two-regular simple bipartite incidence graph. The components are even cycles C_(2r), r>=2. Every labeled vertex has exactly the same named comparison in/out degree in every graph in this family: lower vertices have two higher neighbors, upper have two lower neighbors. All have 2m comparisons, identical comparable-pair count (there are no further transitive relations), no directed triangles, no transitive triples, and compatible total rankings. Nonetheless the posterior count varies with the cycle decomposition.

## Exact cycle probability: min kernel and Euler zigzags

Let E_r be the probability that 2r iid uniform heights respect the alternating lower-upper constraints on C_(2r). If lower heights are x_i, integration over upper heights gives cyclic product of 1-max(x_i,x_(i+1)). Set u_i=1-x_i. Then
E_r = integral_[0,1]^r product_i min(u_i,u_(i+1)) du, u_(r+1)=u_1.
Thus E_r=tr(K^r) for the positive integral operator K on L²[0,1] with kernel min(u,v). Differentiation gives (Kf)''=-f, (Kf)(0)=0, (Kf)'(1)=0; eigenfunctions sqrt(2) sin((j+1/2)pi u) form the sine basis with these conditions (extend oddly at zero and evenly at one). Eigenvalues lambda_j=4/[pi²(2j+1)²], j>=0. The operator is Hilbert–Schmidt, and r>=2 ensures the cyclic trace integral and the summable eigenvalue expression agree. Therefore
E_r=(4/pi²)^r(1-2^(-2r)) zeta(2r).
In particular E_2=1/6, E_3=1/15, E_4=17/630.

There is also an exact integer combinatorial proof of the same probability. In a valid circular alternating order, the smallest height belongs to one of the r lower positions; fixing that position, the remaining path of 2r-1 named positions alternates and has A_(2r-1) compatible permutations, where A_j is the Euler zigzag number. Hence E_r=r A_(2r-1)/(2r)!. The cycle integral is an exact bridge from a continuous min kernel to a literal named order count.

For components of half-sizes r_1,...,r_k (sum m), the restrictions are independent under iid heights, so
e(P)=(2m)! product_i E_(r_i).
Here the product is a probability from actual disjoint named components, not an independence approximation on overlapping comparison sets.

## Sharp extrema for identical degree profile

For a,b>=2, E_a E_b>E_(a+b), since the product of the two positive eigenvalue sums includes all diagonal terms plus strictly positive off-diagonal terms. Merging any two components strictly reduces the compatible-ranking count. Thus the unique minimizing component partition is the single C_(2m).

Conversely splitting any half-length >=4 strictly increases the count, so a maximizing partition contains only 2 and 3. Three twos give E_2^3=1/216>1/225=E_3², so at most one three can occur. Therefore the unique maximizing component partition consists of all C4 if m is even, and one C6 plus C4s if m is odd. The minimum and maximum are respectively
(2m)! E_m,
(2m)! (1/6)^(m/2) if m even,
(2m)! (1/15)(1/6)^((m-3)/2) if m odd.
For even m, their ratio is exactly
[(pi²/4)/sqrt(6)]^m / [(1-2^(-2m))zeta(2m)].
Since the denominator tends to one exponentially and pi²/4>sqrt(6), the posterior state-count ratio grows exponentially in m despite identical *named degrees and closure coverage*. In bits the entropy gap is m log2(pi²/(4sqrt(6)))+O(1) (about 0.0105m bits), with the odd-m case differing by a constant. This is not a statistical confidence interval; it is an exact combinatorial counterexample to a scalar confidence heuristic.

## A concrete comparison scheduler prediction

For a single component of half-length r, the conditional density of a specified reflected lower coordinate u is
f_r(u)=K^r(u,u)/E_r = sum_j lambda_j^r [2 sin²((j+1/2)pi u)]/E_r.
It converges in total variation to f_infty(u)=2 sin²(pi u/2)=1-cos(pi u) at rate O(9^-r), because it is a convex mixture of probability densities and the sum of all nonleading weights is O(9^-r) for r>=2. A named upper height has the same density f_r, by swapping the shores and reflecting all heights. Two different components remain independent conditioned on their comparisons.

For two equal-size components, a comparison between their lower vertices has orientation probability exactly 1/2, giving one bit. For a lower from one large component and an upper from another, the chronological event is u+v>1 under the reflected coordinates. Hence its limiting success probability is
1 - integral_0^1 (1-cos(pi u))[(1-u)-sin(pi u)/pi] du
=1/2+4/pi².
The error is O(9^-r+9^-s) for half-lengths r,s. Even though both pairs are unobserved and their endpoints have the same respective degree profile, these choices have different information gains. For distinct C4 components specifically, f_2(u)=6u²−4u³; integrating gives lower-before-upper probability 9/10 exactly. Thus the cross-shore read carries binary entropy h_2(0.9), not one bit. This is a posterior calculation for a declared ideal ranking model, not a universal schedule recommendation under noisy or nontransitive preferences.

## Exact replay

Enumerate each integer partition of m into parts >=2 through m=8, build the bipartite cycle comparison graph, and count all linear extensions by subset DP (add any unchosen item whose entire predecessor mask is chosen). All 21 partition checks agree exactly with the product law. Single-cycle counts at r=2..8: 4,48,1088,39680,2122752,156577792,15230058496. At eight sites two C4s give 1120 extensions versus C8's 1088. With the additional named cross-shore comparison between distinct C4s, 1008 of 1120 extensions survive, exactly 9/10. At sixteen sites the minimum single C16 has 15,230,058,496 and maximum four C4s has 16,144,128,000 extensions. The all-order proofs use the analytic kernel/alternating word structure, not extrapolation from this enumeration.

## Archive lenses

* [Brownian min kernel versus gcd Gram](https://github.com/eliottcassidy2000/math/blob/a19db7e4bfc261979038aead3cf88860fd4ce185/05-knowledge/results/session278_signed_corrections_20261112/SYNTHESIS.md): the positive min kernel is an actual integral Gram carrier here, not merely a spectral analogy.
* [Poset four-collar boundary](https://github.com/eliottcassidy2000/math/blob/a19db7e4bfc261979038aead3cf88860fd4ce185/05-knowledge/results/poset_four_collar_boundary_20261019.md): named linear-extension counts and endpoint shuffles retain information beyond marginal degree.
* [Poset tiling weighted extensions](https://github.com/eliottcassidy2000/math/blob/a19db7e4bfc261979038aead3cf88860fd4ce185/05-knowledge/results/poset_tiling_bigospeedrun_20261130/ROUND-1.md): a literal ideal-state recurrence explains how to count the actual constrained rankings without treating every Hamilton path as a linear extension.
* Peer [partial score shell](https://github.com/eliottcassidy2000/each-problem/commit/5d1b3890572c6b50b60946eb4fc5f71dbd71513d) similarly retains a richer state than one score vector; our entropy gap already arises with equal named comparison degrees on a simple acyclic carrier.

Next test: extend the extremal comparison-design result to three-regular height-two boards (the kernel becomes a genuine hyperedge factor), or compute the most informative pair on arbitrary unions of these cycles. No claim that these rankings model clinical treatment efficacy, hiring, or actual sports or model-performance distributions.
