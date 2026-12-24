# S270 continuation — exact averaged-spine tomography on a cut-switching orbit

2026-12-24. Proved elementary weighted-design identities for actual tournament orientations. No unrestricted Hamilton spectrum, global class-count recurrence or second-moment equality is claimed.

## Input

[Session270](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S270.md) and [the common marked carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session270_chanpak_enumeration_20261111/carrier/PROOF.md) obtain an exact mean Hamilton count over every one of the 2^(km) cross orientations of a fixed k-site core C and an ordered m-site transitive spine. Its averaged transform recovers q_1,...,q_r from spine lengths up to r−1. [Open question 5](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session270_chanpak_enumeration_20261111/OPEN_QUESTIONS.md) asks to reduce the number of physical queries.

## Theorem 1: every cross-cut orbit gives the exact complete mean

Fix k,m>=1. Let a_ij∈{−1,+1} be ANY fixed base cross-orientation matrix, with +1 meaning core i→spine j. Choose independent uniform signs u_i,v_j, fixing one core sign to +1. Use the actual cross orientations

    X_ij = a_ij u_i v_j.

Leave all core and spine arcs unchanged. Exactly 2^(k+m−1) different labeled cross boards result: K_(k,m) is connected and the only kernel of vertex-sign action before gauge fixing is the simultaneous global sign. These are one coset of the cut space of the complete bipartite graph.

For every directed Hamilton word P, the required cross-edge set F is a forest (a subgraph of its undirected simple path). Its required edge-sign pattern is achieved by exactly 2^(k+m−1−|F|) sign assignments, because constraints along a forest are independent; choose the sign of one vertex in each component and propagate. This includes isolated sites. Thus the probability that P is legal is identical to its probability in the completely independent cross ensemble, namely either zero if its fixed same-shore arcs are illegal, or 2^(−|F|). Summing over words proves

    2^(−(k+m−1)) sum_{u,v mod global sign} H(C,spine; a_ij u_i v_j)
      = 2^(−km) sum_{all X} H(C,spine; X).

In fact this works for every weighted sum of indicators of specified directed simple paths, and every specified vertex-disjoint path cover. No probabilistic approximation is involved. Fixed same-shore arcs can be arbitrary rather than just core/spine. The old mean is therefore constant on every affine cut orbit, despite the 2^((k−1)(m−1)) distinct cycle-syndrome cosets. Each coset contains a board on either side of (or equal to) the same mean. This is not a statement that their H histograms match.

For tomography at r<=k, use m=0,1,...,r−1. The r−1 stage needs at most 2^(k+r−2) queries rather than 2^(k(r−1)); all are physically realizable. For m=1 the savings vanish, as expected. The S270 triangular transform applied to the exact orbit averages is unchanged. Summing all integer queries first avoids numerical loss. If desired one can multiply the coset sum by exactly 2^((k−1)(m−1)) to recover the full sum.

## Theorem 2: optimality in the forest-moment model

Any positive weighted design on cross orientations matching the uniform joint distribution of the signs on every forest needs at least 2^(k+m−1) support points. Apply this requirement to a single spanning tree: there are exactly 2^(k+m−1) tree sign assignments, each requiring positive mass. The cut-orbit construction attains this bound with equal weights; every spanning tree gets each pattern once. This is an optimality theorem for the forest-moment model, NOT a lower bound for just the single scalar H mean.

Even if one demands only joint distributions on cross linear forests (maximum degree two), a longest alternating path gives a lower bound 2^min(k+m−1,2 min(k,m)); in particular at |k−m|<=1 it meets the cut orbit support size. At m much smaller than k another exact design may be cheaper: choose independent fair vectors at each spine position from a binary pairwise-independent family on k coordinates (e.g. all linear functionals on distinct nonzero labels in F2^d, d=ceil(log_2(k+1))). Since at most two incident arcs at any spine vertex are used by a Hamilton path, the product design of size 2^(dm) also preserves the exact mean. Dually 2^(k ceil(log2(m+1))) is available. Choosing the cheapest among these three physical banks gives a strict improvement over either alone in some aspect ratios. No unrestricted query-minimality claim.

## Theorem 3: where the next moment sees the erased cycle

Fix two directed Hamilton words P,Q whose same-shore constraints are legal and whose shared cross edges require the same orientation. If incompatible, both ensemble probabilities are zero. Let G be their cross-edge union, with v involved vertices, c components and e distinct edges. In the cut orbit, if the required cycle products match the base a on every cycle, their joint probability is 2^−(v−c); otherwise zero. In the full independent orbit it is 2^−e regardless of cycle products. This follows by the same propagation on a spanning forest of G; each additional cycle is a consistency check, not another independent sign read. Therefore the compatible joint probability ratio is precisely 2^(e−v+c), the cycle-rank price. This gives an exact decomposition of the second moment into named cycle-syndrome contributions. The first moment is special because a path has no cycles.

Small exact counterexample: a two-site core 0→1 and two-site spine 2→3, base all positive cross arcs. Over all 16 orientations the sums of H and H² are 48 and 192, hence mean 3 and second moment 12. Over the eight cut-orbit orientations they are 24 and 104, hence mean 3 but second moment 13. This witnesses the missing rectangle register with a genuine tournament statistic. No second-moment preservation is assumed.

## Corollary: entire tournament switching orbit has exact uniform Hamilton mean

For an arbitrary complete tournament on n>=1, apply vertex-sign switching to EVERY edge. It has 2^(n−1) distinct labeled boards in that switching class (connected underlying graph). Every specified ordered permutation is a spanning undirected path, so its required orientations select exactly one board in the switching orbit. Hence

    sum_{T' in switching orbit of T} H(T')=n!.

This is an actual bijection between permutations and marked pairs (switched board, directed Hamilton path); not a bijection with the unmarked tournament metagraph or a claim of distinct H values. It shows uniform first moment in each switching class independently of its internal cycle data.

## Reproduction and archive links

Enumerated both the complete orientations and all rank-one sign patterns for k=1..4,m=1..3 with km<=9 and k+m<=7, for every labeled core orientation. Direct permutation DFS counted H; all 161 core/size cases passed cross-multiplied exact means. The 2+2 second-moment counterexample was found in that same replay. These are checks of the formulas, not their proof.

Three archive lenses:
- [S18 WL row codec](https://github.com/eliottcassidy2000/math/commit/d6ae84dfa3e047297a6b69acf7ccadecce7efb88): row-based fingerprints remove costs only within a valid decoder. Here rank-one row and column signs form an EXACT quadrature for paths, not a heuristic reconstruction of arbitrary matrices.
- [S1 matched-bound mutual runner census](https://github.com/eliottcassidy2000/math/commit/7063408d231b50516922e7ac7cc41305e07f8e18): matching the ensemble carrier before comparing means is essential; preserving a first moment does not preserve a lower envelope.
- [S108 threshold-split logical reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2477-from-boxeph-2026-07-18-boxeph-s108-the-m-split--the.md): isolate exactly the unsupplied assumption rather than infer it from a weaker observation; here cycles are the precise higher-moment obstruction.
- [Peer odd/even named line masks and cut code](https://github.com/eliottcassidy2000/each-problem/commit/89f6b170d9f94043f6dc917c83bd1820f5792440) uses an orientation-recovery cut code on a line graph; here the bipartite cut space preserves first moments and deliberately loses cycle-space degrees of freedom.

Next: find the minimum support for designs preserving just the path-count functional for all possible cores, rather than every forest character; determine how many affine cosets suffice for exact second-moment recovery.
