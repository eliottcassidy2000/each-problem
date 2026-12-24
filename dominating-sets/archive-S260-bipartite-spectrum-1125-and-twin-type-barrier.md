# S260: all-order bipartite spectrum below1125, connected obstruction55, and the quantitative twin-type barrier

Hadamard chronological pass191. [S260 bipartite spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session260_quasiperfect_chanpak_20261111/constructors/BIPARTITE_COVERAGE.md) established the exact count spectrum below225, including exception43. We extend the complete cutoff by a factor five using a connected spanning-tree rooted search and a known sharp order bound. We also show why bounded false-twin/shore grammars cannot cover generic primes even if their integer output formulas look rich.

## 1. Proven cutoff and exact monotone enumeration

Use the established Bród–Skupień sharp tree lower bound and Wagner's extension to graphs without isolated vertices, e.g. [Stephan Wagner, A Note on the Number of Dominating Sets of a Graph, Theorems1–2, Corollary3](https://www.math.tugraz.at/~wagner/dominating.pdf). Credit this all-order bound to that literature, not a new result here. For order n≥2 without isolates, the minimum is 5^(n/3) at n=0 mod3, 9*5^((n−4)/3) at n=1 mod3, and 3*5^((n−2)/3) at n=2 mod3. At n13 this lower bound equals1125 and is increasing thereafter.

A graph of domination count below1125 therefore has at most12 nonisolated vertices. It suffices to enumerate each connected bipartite component of order≤12 with count below1125. Isolated vertices have no effect on the count, and component counts multiply.

Exact enumeration procedure:
1. Generate all unlabelled trees through order12 by attaching a single leaf in every possible way to the previous order's tree representatives. Canonical code: minimum over roots of recursively sorted child encodings in parentheses. Every larger tree deletes a leaf, and rooted codes are exact structural isomorphism invariants; hence complete.
2. Every connected bipartite graph has a spanning tree. Each spanning tree gives its graph's unique bipartition up to swapping shores. Convert each tree to a binary cross-adjacency matrix. From each accepted matrix add every possible absent cross edge, retaining or rejecting the child by exact domination count. Domination is monotone nondecreasing under edge addition; consequently any connected graph below the threshold has an accepted chain from a spanning tree, never crossing a rejected state.
3. Canonicalize each matrix by sorting rows according to degree, permuting within the equal-degree groups and, for each fixed row order, sorting column bit strings lexicographically (this minimizes row-major binary code among column permutations). Use the smallest resulting code; also compare the transpose when shores have equal size. Row degrees are isomorphism invariants; conversely equal codes give a bijective shore-preserving label map. The smaller shore is the row shore otherwise. This is exact deduplication for connected bipartite graphs, not a degree-sequence proxy or randomized hash.
4. For row subset S, every column not in N(S) is forced into the chosen column subset T. Enumerate the remaining free columns and accept iff T dominates all unselected rows. Count these pairs exactly, early-stop once1125 found. This counts dominating sets directly.

Complete enumeration stats ('seen' includes all accepted and rejected candidate children, unified by exact code):

    n    trees   accepted connected   seen
    2       1           1               1
    3       1           1               1
    4       2           3               3
    5       3           5               5
    6       6          17              17
    7      11          44              44
    8      23         182             182
    9      47         730             730
    10    106        4032            4032
    11    235       18831           23681
    12    551        7002           28155

30,848 accepted connected graph representatives. All realized counts have explicit witness matrices in [certificate JSON](https://github.com/eliottcassidy2000/each-problem/blob/2e78c4ccef6c4617bd2e1be8b463a54a52865a43/dominating-sets/archive-S260-bipartite-spectrum-below1125-witnesses.json). For every stored connected nontrivial witness independently recounted by closed-neighborhood unions over ALL vertex subsets, 556 exact checks.

## 2. Complete cutoff theorem (and connected 55 exception)

The only positive odd counts below1125 absent from connected bipartite graphs are

    7,13,21,43,55.

All 557 remaining odd values (including1 as the one-vertex graph) already occur by order11. Component-product closure adds precisely 55=5*11, with the attained factors giving a literal disconnected witness. None of 7,13,43 is composite, and 21=3*7 has absent factor7. Consequently **the arbitrary-order bipartite domination spectrum below1125 is exactly ALL positive odd values except 7,13,21,43.** This extends the earlier cutoff225 by fivefold; connected 55 is also proved absent at every order, though disconnected 55 occurs. The result does not assert that four exceptions suffice at unbounded height. The oddness theorem is inherited (also noted in Wagner's introduction).

The complete scan is much smaller than enumerating all labelled rectangular 0/1 matrices through order12; every rejection is a monotonicity certificate covering its entire edge-addition cone. The only external theorem invoked is the explicit size cutoff; no general conjecture is imported.

## 3. New asymptotic resource obstruction: bounded false-twin types cannot cover generic primes

Let d(G) be the dominating-set count and X a count cutoff. If G is connected bipartite with shores p,q and two or more vertices, all vertices have a neighbor. Selecting all vertices of one shore and any subset of the opposite shore always dominates G. Thus d(G)≥2^max(p,q), hence both shores have at most log₂ X vertices when d(G)≤X.

First, if one shore has p bounded vertices, the vertices on the other shore fall into at most 2^p−1 nonempty neighborhood types. The graph is determined up to isomorphism by p and their multiplicities, each at most floor(log₂ X). Hence the number of distinct counts arising from connected graphs whose smaller shore is≤P is at most

    Σ_(p=1..P) (floor(log₂ X)+1)^(2^p−1).

For fixed P this is polylogarithmic; it addresses any constructor with a fixed finite small shore, not just a particular affine family. Quantitatively, for P≤log₂ log₂ X−log₂ log₂ log₂ X−C with fixed C>0, the bound is X^(2^(−C)+o(1))=o(X/log X). Since a prime domination count >1 must live in a single nontrivial connected component, by the prime number theorem almost all primes ≤X have no bipartite dominating-count witness with such a small shore (regardless of whether a larger witness exists).

A stronger two-shore statement uses total false-twin types t. Vertices in each shore with identical neighborhoods can be grouped; the quotient is a bipartite graph on t types, with type sizes attached. If two types are adjacent their complete cross pair is present; otherwise no edge. For t_L+t_R=t, there are at most 2^(t_L*t_R) possible labelled quotient adjacency matrices and (floor(log₂ X)+1)^t multiplicity lists. Thus the count of attainable numbers from connected bipartite graphs with at most T types and d≤X is bounded by

    Σ_(t=1..T) (t+1) 2^(floor(t²/4)) (floor(log₂ X)+1)^t.

For any fixed eps>0 and T≤(2−eps) sqrt(log₂ X), its logarithm base2 is ≤(1−eps+eps²/4)log₂ X+o(log X), so again it is o(X/log X). Therefore *almost all primes through X* cannot come from fewer than (2−eps)sqrt(log₂ X) false-twin types even when full integer arithmetic on the multiplicities is allowed. This is a universal information/physical realization lower bound, not a claim of nonexistence for the primes themselves. In particular S260's six-coordinate shore-hub and fixed twin-grammar positive families require genuinely new active types to handle generic prime targets; rearming only a bounded set of twin slots cannot suffice.

This bound is compatible with the finite census and the tournament domination-defect inequality. It does not transfer to arbitrary tournaments lacking the bipartite quotient condition, nor resolve the all-integer support or zero-defect adapter.

## 4. Fresh archive and peer bridges

- [March 15 S116f](https://github.com/eliottcassidy2000/math/commit/6ca30478d515aaf0a66dd142bfb2cdf6cf0b0013): rapidity counts doublings; here the relevant exact count budget bounds shore size logarithmically, while the number of retained type coordinates must grow as a square root of logarithm.
- [June 30 S52](https://github.com/eliottcassidy2000/math/commit/7e95f7e7017bc6d7580b6d028b81832474510e4d): artificial cutoff yielded a false clean regime, repaired by sound bounding. In contrast the known order bound makes the present all-order finite census complete.
- [July 16 S23](https://github.com/eliottcassidy2000/math/commit/66a0e1ba1573b50048e3dcfff2a44e247258eafa): body-weighted versus support-only Ramanujan witness classes; the multiplicity of each actual false-twin neighborhood here is the retained body coordinate, not one scalar output.
- [Euler S62b](https://github.com/eliottcassidy2000/each-problem/commit/e291476fa9887cbfde66ac3a416060aa57f955d9) sees pair layers cancel and the triple changes winner. Similarly a large number of binary choices of multiplicity does not bypass the growing **number of named types** proved necessary here. This is a support/complexity statement, not another odd-cycle-packing identity.
- [Gauss S181](https://github.com/eliottcassidy2000/each-problem/commit/7f373d224dcce9601f0cdce23d0d45158cd56ff0) retains actual named multiport charges; the present two-shore type bound is another rigorous cost that cannot be read from scalar output alone.

The four-exception bipartite spectrum remains open beyond the verified cutoff. No solution of Chan–Pak or quasiperfect existence is asserted.
