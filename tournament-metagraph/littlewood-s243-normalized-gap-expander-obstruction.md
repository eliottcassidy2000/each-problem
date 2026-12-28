# S243 audit — tournament reversal metagraphs are not normalized spectral expanders

Source [Opus S243](https://github.com/eliottcassidy2000/math/commit/0928b696d85d9fb1c3e0022fbb41482d34261213) extrapolates near-full degree to a random regular expander. The following proves that implication false, for both ordinary and converse-merged simple metagraphs, even though the average-degree asymptotic is true.

Let n≥3, m=binom(n,2), X={±1}^m be the labeled tournament cube. Let G be S_n acting by relabeling, or S_n×C₂ acting by relabeling and global arc reversal. Let W be the quotient Markov chain obtained by flipping a uniformly random arc. Its stationary measure is proportional to the orbit size; it retains all flip multiplicities and loops. Let U be the connected simple quotient graph obtained by deleting loops and merging parallels, with ordinary degree-stationary random walk (n≥4 suffices).

## Exact weighted gap

The cube Walsh character of a k-edge subset has eigenvalue 1−2k/m. The quotient operator is its restriction to G-invariant functions, since cube transitions commute with G. There is no invariant linear function: the transposition of the endpoints of a given edge sends the coefficient of that edge to its negative. For both groups define the centered score s_i=Σ_{j≠i} S_ij, S antisymmetric sign adjacency. The nonzero function

`f=Σ_i s_i²−n(n−1)=2Σ_i Σ_{j<k, j,k≠i} S_ij S_ik`

is invariant under relabeling and global reversal and has pure Walsh degree two. Thus the ordinary (top nontrivial) spectral gap of W is exactly 4/m; the lazy gap is 2/m. This does not require asymptotics or random-matrix heuristics. The entire weighted quotient spectrum is the cube spectrum with multiplicities given by invariant subspace dimensions (signed Burnside on k-edge subsets).

## Transfer to the unweighted simple graph

We prove that an exponentially small proportion of orbit classes have any close nontrivial signed relabeling: dist(x,gx)≤2 for some g≠1. Here distance counts differing unordered arcs. For a permutation σ moving s vertices, at least

`M = binom(n,2)−binom(n−s,2)−s/2 = s(2n−s−2)/2`

unordered pairs are moved. On each moved pair orbit of length L≥2, prescribing all agreement/disagreement signs with the permuted orientation imposes L−1 independent binary constraints, regardless of any consistency condition from the signed action. Therefore for any specified at-most-two mismatch positions the probability is at most 2^(−M/2), since sum(L−1)≥M/2. Multiplying by 1+m+binom(m,2)=O(n⁴) bounds the close-event probability. For ordinary nonidentity permutations use ≤n^s possibilities of each support size s≥2 and M/2≥s(n−2)/4; the geometric sum is O(n^C 2^(−n/2)) for an absolute C. For a global reversal composed with σ, every edge between fixed vertices is necessarily a mismatch. If there are ≥3 fixed vertices the event is impossible. Otherwise s≥n−2, and the same estimate bounds the total by O(n! n⁴ 2^(−(n−2)²/4)), super-exponentially small. This includes the pure converse, which cannot be close for n≥3.

Let B be the invariant bad set of such x. The bound is on labeled measure. Burnside converts it to the uniform class measure without multiplying it by n!:

`#(B/G) / #(X/G) ≤ |B|/|X| + Σ_(g≠1)|Fix(g)|/|X|.`

Indeed use Burnside's numerator for B and lower bound the denominator by the identity term. Each fixed event is a special case of the same close-event estimate, so both terms are O(n^C 2^(−n/2)). The orbit-size-weighted and uniform-class measures also differ in TV by O(n^C 2^(−n/2)): off B every stabilizer is trivial and every orbit has size |G|, so the conditional measures agree. Write η for a bound of that order.

Outside B a vertex has exactly m distinct simple neighbors and no loop. A loop would give dist(x,gx)≤1; a collision between different one-edge changes would yield dist(x,gx)≤2. Consequently the simple graph's average degree is m(1−O(η)). Its degree-stationary measure differs from either uniform classes or orbit-weighted measure by O(η), since degrees are ≤m everywhere and equal m off B. At good vertices the simple and weighted transition probabilities agree exactly. Their stationary joint laws (vertex, one-step neighbor) therefore differ in TV by O(η).

The statistic f above is bounded in magnitude by O(n³) and has labeled mean zero and exact variance 4n·binom(n−1,2) (distinct wedge monomials are orthogonal). Its variance under simple degree stationarity differs by O(n⁶η), and its Dirichlet form differs from that of W by O(n⁶η), because the squared increment is bounded by O(n⁶). The Rayleigh quotient hence yields

`gap(U) ≤ 4/m + O(n^C 2^(−n/2))`

(with C enlarged). In particular the normalized spectral gap tends to zero, rather than staying uniformly positive. This is an upper bound, NOT a matching lower bound for U. By the same argument the lazy simple gap is at most 2/m+exponentially small. Nearly maximal average degree alone cannot certify expansion. The cube-induced weighted chain also has exact eigenfunction obstruction at degree two for the merged graph. Unnormalized edge expansion is a different question.

Three archive links: [Walsh score projection and tail](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [literal metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [signed cycle index](https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b). Compare [the named matching stabilizer](https://github.com/eliottcassidy2000/each-problem/commit/cca87d6d3c06603b0ebd5adddd3611815e74fb00) and [semilinear orientation census](https://github.com/eliottcassidy2000/each-problem/commit/a06498bbf54e491ad4ba9328c7eba3d05213ef94): a physical orbit-level transition must retain the precise symmetry, rather than equate its collapsed degree with a random model. 
