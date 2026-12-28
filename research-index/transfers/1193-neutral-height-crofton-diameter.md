# Transfer 1193 — discrete Crofton law for neutral rank repair; sharp diameter floor

Source: [Opus March 22 S199, deep Buffon](https://github.com/eliottcassidy2000/math/commit/f3fb935c5ca1758746c91fcd7be8938be90294f4), and [actual computation](https://github.com/eliottcassidy2000/math/commit/ca1847d1fac8f6b908398b6204a3102285841ae9). The geometric move is replacing a displacement by the count of crossed cuts. The ordinary Buffon probability for a short needle of directional length L(theta) is the average of L(theta)|sin(theta)|/D, not the average of L(theta) alone. To realize a Wallis integrand |sin(theta)|^(2k) by a physical needle with k>=1, the length profile must be D|sin(theta)|^(2k-1). This corrects the archived profile. Rotation invariance alone also does not choose a probability on the chords of a fixed disk: varying the radial distribution preserves rotations. Here we keep the full *named* height assignment before using a cut-count identity.

## Exact exponent without permutations

For a connected bipartite marked graph F on h>=2 sites define K(F) as in [Transfer 1192](https://github.com/eliottcassidy2000/each-problem/commit/59f8604d7185274137f4e38b54d2e814146702e2): the first power of c in the rare-noise neutral motif coefficient. Let H:V->Z range over unit-edge height maps, |H_u-H_v|=1. Write a_1<=...<=a_h for the sorted heights and m=floor(h/2). Then

    K(F) = min_H sum_(i : a_i=a_(i+1)) min(i,h-i)
         = floor(h^2/4) - max_H sum_i |a_i - med(a)|.

The minimum over corrected rank positions for any fixed height is always attained by *consecutive* positions, though the minimizer need not be unique. Proof: ignoring the rank order constraint gives an unmarked transport lower bound. Sorting any selected distinct target positions and matching them monotonically to the heights minimizes total absolute displacement (exchange inequality). The resulting order, reversing it for strongest-first ranks, respects every directed height edge. Since F is connected, its height set is a full integer interval. Thus successive a differences are either 0 or 1. Set b_i=a_i-i; b is nonincreasing, while fitting distinct increasing integer target positions i+y_i means y_i is nondecreasing. Pair opposite indices: for i<j and b_i>=b_j, y_i<=y_j,

    |b_i-y_i|+|b_j-y_j| >= b_i-b_j.

A constant integer median of b attains all bounds, including the central point when h is odd. Summing opposite differences gives the cut formula: each repeated height creates a unit drop of b across that cut and pays min(i,h-i). Without repeats the sum of all cut weights is floor(h²/4); summing only the cuts with a height jump instead gives the median deviation of a. This is a literal discrete Crofton count and proves the exponent independently of latent-order enumeration. It also gives the standard one-dimensional transport cost (crossed integer cuts counted with multiplicity); it is not a Euclidean area estimate.

## Diameter lower bound and complete equality classification

Let D be the graph diameter. Every H has at most D strict height jumps, since it is 1-Lipschitz in graph distance. The largest D cut weights min(i,h-i) are the central D entries of the triangular profile. Their sum is floor(h²/4)-floor((h-D)²/4). Hence

    K(F) >= floor((h-D)^2/4).

Equality holds exactly for a path with its two end levels replaced by balanced nonempty leaf sets (a balanced double broom; for D=2 this includes every star, since the leaves can be divided between the two levels; D=1 is K2). To see necessity, every maximizing set of D weights is a consecutive central block, with at most the choice between tied outer endpoints. The height span must be D: decreasing the number of selected weights strictly decreases their positive sum. Thus every intermediate height level is a singleton and the extreme level sizes differ by at most one. All edges join adjacent levels; connectedness forces every extreme vertex to be joined to its unique adjacent interior vertex and all intermediate consecutive edges to exist. No others are possible. Conversely assign the consecutive heights along the spine and to the balanced leaf sets; their cut set is exactly central. In particular the exponent zero occurs only for paths, and the diameter obstruction is strict for every connected bipartite graph containing a cycle.

For complete bipartite K_(p,q), p<=q, the exact result is floor((p+q)^2/4)-q. If one shore takes two different heights their difference must be 2 and the opposite shore is constant at the intermediate height. If both shores constant the median deviation is at most p. If a shore of size q varies between the two extreme levels around a constant shore of size p, the two jump weights at positions t and t+p sum to at most h-p=q, attained by splitting q as evenly as possible. Interchanging the shores gives at most p instead. This independently agrees with the metric interpretation of Klein's balanced matching dual.

## Tree metric refinement and computable DP

For a tree T choose a centroid v (every component of T-v has size <=h/2). For any H,
    sum |H(u)-med(H)| <= sum |H(u)-H(v)| <= sum dist(u,v)
                       = sum_(edges e) min(s_e,h-s_e),
where deleting e leaves a side of size s_e. Equality in the second inequality requires each entire centroid branch to be monotone away from v, up or down. Equality in the first requires H(v) to be a median. Thus the *tree* diameter bound has a separate sharp centroid refinement: the maximum median deviation equals the centroid distance sum iff the branch sizes can be partitioned into two parts each <=floor(h/2). If not, it is strictly less.

One can also optimize exactly in polynomial time. The max median deviation equals max over disjoint balanced sign teams (m labels +, m labels -, one zero if odd) of max_H sum sign(u)H(u). For trees, orient edges away from the root. The expression telescopes to sum_(edges e) epsilon_e b_e, where epsilon_e=±1 is the edge height increment and b_e is the signed team imbalance in its descendant subtree. The increments can be chosen independently, so the optimum is sum |b_e|. Tree DP keeps for each subtree the number of plus and minus labels used (or imbalance plus whether the unique zero was used), combines child tables by convolution, adds |child imbalance| for the joining edge, and combines with each allowed root sign. At the root enforce equal counts and the parity-appropriate zero count. This computes K(T) without enumerating either coherent orders or all height maps. It is the tree form of the balanced minimum-distance matching observer; it preserves physical cuts.

## Replay

Enumerate all labeled connected bipartite graphs n=2..6; fix a rooted BFS tree, enumerate its 2^(n-1) sign choices to produce H, reject non-tree edges with height difference other than one. Compute the repeated-height cost and check the diameter bound and the equality characterization above. Results (graph count, number of equality graphs, failures): n2 (1,1,0), n3 (3,3,0), n4 (19,16,0), n5 (195,125,0), n6 (3031,816,0). These exact small checks complement the all-size proof. In odd and even trees the DP carries the zero-count condition explicitly; neither random score fluctuations nor uniform-prime adjacency are inferred from this finite graph invariant.

## Archive lenses

- [Closed-gap isotonic mass allocation](https://github.com/eliottcassidy2000/math/commit/b3c24ec417e353c70b070d9366ac469e4f9b9cae): monotone constraints support an actual optimization, not merely a geometric metaphor. Here reversing monotonicity makes a constant median exact.
- [Finite-collar height histogram](https://github.com/eliottcassidy2000/math/commit/6b96c51f892c99548ede99aaabc95f25c0d630f7): a height count may compress dramatically while the physical input support does not. Here the histogram is sufficient for cost only after checking the original edge constraints.
- [Sparse paired-energy height readout](https://github.com/eliottcassidy2000/math/commit/2aaf5998d70ebbdb2e62dcd172d50d1a34373a03): a signed anchor inverts a fold; here absolute cost forgets the anchor by translation, but the height assignment must retain the marked graph.

Status: rigorous for the rare-noise motif exponent, not the leading probability coefficient or a general Hamilton maximization or Gilbreath proof. 
