# Transfer 1032 — the score/curl split has an exact orbit simplex and entropy law

Source [Opus March 21 S133](https://github.com/eliottcassidy2000/math/commit/73d5bdb96568809cea6694b03496957a5bc4c09a), manifest index 768/raw 769. The archive equated the real score dimension, the GS free coordinate count, and information. Those are different. We develop a precise statistical and metric refinement of the archived curl rotation theorem: despite zero cross-covariance the two real Hodge sectors are almost maximally dependent as discrete variables; their residual fiber is a weighted cyclic-Laplacian simplex.

## 1. Boundary, gradient, and circulation

Orient each reference edge i<j as i→j with incidence column e_i−e_j. Let B be the n×M incidence matrix, M=binom(n,2), and x∈{±1}^M the tournament sign vector. Then Bx=s (centered outdegree), not Bᵀx. In the convention where the usual boundary uses head minus tail, this has the opposite sign. The coboundary goes from vertices to edges. A sign orientation is naturally an integral or real chain; reducing the ±1 signs modulo two makes them indistinguishable.

BBᵀ=nI−J; orthogonal projection onto the gradient sector is P=BᵀB/n, and onto the circulation sector is I−P. Kernel(B) has dimension M−n+1; its *intersection with the sign cube* comprises regular tournaments (empty in even order). Fixing a named path leaves M−n+1 unconstrained coordinate bits but those coordinates do not form the orthogonal circulation subspace. The real lattice split has the known critical-group obstruction (Z/n)^(n−2) over integers; see [archived integral repair](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/research/m3c-integral-score-circulation-critical-group-and-modular-blindness.md).

Under uniform independent fair edges, Cov(x)=I_M, so the true gradient energy fraction is E||Px||²/E||x||²=rank P/M=2/n, and Cov(Px,(I−P)x)=0. This is not the 96% explained variance of the scalar Hamilton count. In particular the score entropy is at most n log₂ n, a vanishing fraction of the M bits in the tournament. Neither chain exactness nor the dimension count means “96% tightness.”

## 2. Exact hidden score simplex

Use the [archived exact named triangle-curl fiber theorem](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/session36_information_curl_contexts_20261023/lattice/METRIC_CURL_RECOVERY.md). For completeness its fixed-label argument is short: if two sign boards have identical signed triangle curls, anchoring at one vertex gives difference x_ij−y_ij=a_i−a_j. All differences are 0,±2, so the potential is constant or has exactly two levels. In the latter case the difference is precisely reversal of a uniform directed cut. Such cuts are the initial segments of the ordered SCC list. Thus the full named curl fiber consists of k cyclic rotations of the k ordered strong components, with all internal arcs fixed.

Let the component sizes in cyclic order be a_1,...,a_k, sum a_i=n. Let s^(j) be the centered score vector for the rotation starting at C_j, for j modulo k. Let h_{jl} be the total size of the cyclic arc of components from j up to but not including l; h_jj=0. Changing the starting component reverses exactly the cut of size h_{jl}. The score displacement on the moved h vertices is −2(n−h), and on the other n−h vertices +2h. Consequently
**||s^(j)−s^(l)||² = 4n h_{jl}(n−h_{jl})**.

Write D_j=s^(j+1)−s^(j)=−2n·1_{C_j}+2a_j·1. The Gram of the k cyclic differences has entries
DᵀD=4n²(diag(a)−aaᵀ/n).
Its kernel is exactly the all-ones direction, so the k score vectors are affinely independent and span a (k−1)-simplex. The determinant of the principal (k−1)×(k−1) minor, by the rank-one determinant identity, is
(4n²)^(k−1)(∏_j a_j)/n.
Replacing consecutive differences with differences from one common representative is a unit triangular change of basis. Therefore the Euclidean volume of the score simplex is
**(2n)^(k−1) sqrt((∏a_j)/n)/(k−1)!**.
For k=1 the volume convention is 1 and the score vector is known exactly. This is a literal simplex indexed by the *SCC rotation choices*, not the original vertex simplex's nominal dimension.

## 3. Weighted cyclic Laplacian is the exact covariance precision

Let X have columns s^(j) minus their uniform mean, and put G=XᵀX/k. Its nonzero eigenvalues coincide with those of the conditional vertex-score covariance XXᵀ/k. Let R be the cyclic incidence with column j=e_(j+1)−e_j; then XR=D. For k≥2, R is invertible on the zero-sum subspace. For zero-sum u,v the bilinear inverse of diag(a)−aaᵀ/n is uᵀdiag(1/a)v: applying the matrix to diag(1/a)v returns v because Σv=0 (subtract a constant if a zero-sum solution is desired). Thus on the nonconstant subspace,
**G⁺ = k/(4n²) R diag(1/a_j) Rᵀ**.
This is the weighted cycle graph Laplacian on starting-gap labels; for k=2 it has two parallel conductances. The covariance pseudodeterminant is
**pdet G=(4n²)^(k−1)(∏a_j)/(n k^k)**,
since centering k simplex vertices contributes a factor k^(-k) to the determinant. Conditional Bayes squared score error (the trace) is exactly
(2n/k²) Σ_(j,l) h_{jl}(n−h_{jl}).
For a transitive board k=n all sizes 1. The nonzero covariance eigenvalues are n csc²(πj/n), 1≤j<n. For a singleton plus a strong n−1 block, k=2 and trace=n(n−1). This is Brownian-bridge distance around a named cycle; the metric depends on the ordered sizes, whereas the determinant only needs their product.

Exact integer test: for each nontrivial ordered composition of n=2..14, generate its cyclic external score vectors, form their pairwise distances and the differences' Gram determinant (fraction-free elimination). All 16,369 determinant checks and 860,146 pair checks agree. No isomorphism approximation enters.

## 4. Entropy of the curl residual, including its second term

Let K(T) be the labeled full curl and k(T) the number of strong components. Under the uniform labeled tournament law, conditional on K every one of its k rotations is equally likely. They give distinct scores by the distance identity. Hence in bits
H(T|K)=H(s|K)=E log₂ k,
H(K)=M−E log₂ k,
I(s;K)=H(s)−E log₂ k.
This is strong nonlinear dependence despite zero cross-covariance of the underlying orthogonal linear projections. The curl alone nearly determines the score, not the other way around.

The exact asymptotic is
**E log₂ k = 2n·2^(-(n−1)) + (3log₂3−4)n(n−1)·2^(-(2n−3)) + O(n³ log n·8^(-n))**.

Proof. Let A_n=2^binom(n,2), S_n be the strong labeled count. A specific initial cut of size j has probability 2^(-j(n−j)). By a union bound, all cuts of size 3..n−3 have probability O(n³8^(-n)); for 4..n−4 bound the number of subsets by 2^n and each probability by 2^(-4(n−4)). When no such cut occurs, the SCC list consists of a single large component with at most two vertices preceding and at most two following. On either side they are singletons (a tournament of order two cannot be strong). If at least three singletons are outside, specifying their positions and all arcs between them and the large component costs probability O(n³8^(-n)) by direct counting; four outside costs still less. Thus up to this exceptional probability the only nonstrong cases are:
- one singleton and a strong n−1 component, two placements, count 2n S_(n−1), k=2;
- two singleton components and a strong n−2 component, three placements for the large block, count 3n(n−1) S_(n−2), k=3.
All contributions outside these cases are O(n³ log n·8^(-n)) in E log k. The first-order strong expansion follows by the same two-class enumeration: S_(n−1)=A_(n−1)−2(n−1)A_(n−2)+O(n² A_(n−3)), and S_(n−2)=A_(n−2)+O(n A_(n−3)). Substitute into the two contributions and divide by A_n. A_(n−j)/A_n=2^(-j n+j(j+1)/2). This gives the displayed coefficient (3log₂3−4)≈0.754887 rather than an unqualified dimension heuristic.

Also optimal curl-to-score mean-square error, normalized by the total score variance trace n(n−1), equals
2n·2^(-(n−1)) + O(n⁴4^(-n)).
The leading contribution is from the one-singleton case where the conditional trace exactly equals n(n−1); all other nonstrong cases have probability O(n²4^(-n)) and trace ≤n(n−1)^2. The given remainder is a conservative uniform bound.

Exact verification of the finite entropy: count SCC words via
S_n=A_n−Σ_{j<n, j≥1} binom(n,j)S_j A_(n−j),
D_(n,k)=Σ_{j=1}^n binom(n,j)S_j D_(n−j,k−1), D_(0,0)=1.
Then E log₂k=Σ D_(n,k) log₂k/A_n. Verified integer counts through n=24; Σ D_(n,k)=A_n and Σ D_(n,k)/k equals the [archive's connected-graph curl count](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/session36_information_curl_contexts_20261023/root/CURL_CONNECTED_GRAPH_ENUMERATION.md). At n=8 the entropy loss is .1318252401 bits, at n=16 .000976900852 bits, at n=24 .000005722057742 bits.

## Connections

- [Exact labeled curl rotation classification](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/session36_information_curl_contexts_20261023/lattice/METRIC_CURL_RECOVERY.md) supplies the physical fiber; the metric simplex and conditional entropy are the extensions here.
- [Integral critical group](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/research/m3c-integral-score-circulation-critical-group-and-modular-blindness.md) distinguishes real orthogonal independence from modular address ambiguity.
- [Platonic score discriminant clock](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/research/platonic-slab-zonotope-score-discriminant-clock.md) supplies another lattice metric observable rather than a dimension analogy.
- [Peer GS score covariance](https://github.com/eliottcassidy2000/each-problem/commit/b63ad9b10c81ffb66e5f24294090fa6654ca2468) has an exact grounded path-Laplacian chart; here the hidden starting-gap orbit has a weighted cycle Laplacian as precision. The two refer to different populations.
- [Peer finite information ratio](https://github.com/eliottcassidy2000/each-problem/commit/53153768b2f7958ebe7eecd5114a1daf0dfb34bb) similarly separates the scalar register from full board entropy.

Cross-index search in each-problem, abstract-structures, numerology and translations did not surface an identical conditional covariance law; the existing classified curl fibers were reused explicitly. Next: given the score simplex covariance spectrum alone, can the cyclic component size word be recovered up to dihedral symmetry, or are there weighted-cycle cospectral collisions? This does not claim anything about Hamilton path homology or absolute Chan–Pak coverage.
