# S75: the odd-pack inequality first fails at nine sites

Source: [S75](https://github.com/eliottcassidy2000/math/commit/348f3a60164c4cec98c2bbe6fac4cff525b6ec05) asserts alpha1>=alpha2 through n=9 and asks about all orders. Here P_T(z)=sum_k alpha_k z^k is the genuine packing polynomial of vertex-disjoint directed odd cycles (cycle occurrences, not just supports), H=P_T(2).

## Exact counterexample
Let A be the strong four-vertex tournament obtained by deleting a vertex of the cyclic interval tournament C5, and B the regular cyclic interval tournament of order five. Put all cross arcs A->B. Then P_A=1+2z, P_B=1+7z (five directed triangles and two directed five-cycles), and their product is
P_T=1+9z+14z².
Thus alpha2=14>9=alpha1 at n=9. H=75 and P_T(-1)=6>1. An explicit row-bitmask board, bit j means i->j, is [502,508,504,497,96,192,384,272,48]. There are no cross-shore cycles because every cross arc points one way. Counts can be reproduced by directed simple cycle DFS. This refutes the archived proof, not just its hoped-for extrapolation to n>=10.

The error is double counting intersections: if I_v is the number of cycle occurrences using v, then sum_v binom(I_v,2) counts overlapping pairs with multiplicity |intersection|. It is an upper bound on the number of conflict edges, not a lower bound. A Cauchy lower bound for this *weighted* sum does not imply the asserted lower bound for unweighted conflict edges.

The actual Euler characteristic of the independence complex is chi=1-P_T(-1), with reduced chi=-P_T(-1); the empty face contributes only to the augmented count. The displayed board has chi=-5. In general k ordered copies of B have P=(1+7z)^k, so alpha2/alpha1=7(k−1)/2, unbounded, and P(-1)=(-6)^k, unbounded in both directions. Equal Hamilton values are a different constraint, and no general claim about higher-dimensional scissors congruence follows just from a 3D Dehn invariant.

## Sharp minimal order: full canonical census through eight
Generate isomorphism representatives inductively: start one vertex, append all 2^(n−1) orientations to each previous representative, sort by score, then minimize the lex upper-arc bitmask over every permutation inside each equal-score class. This is a complete canonical invariant: every relabeling between score-sorted boards preserves score classes, and every n-board has an (n−1)-card already represented. Enumerate every odd simple cycle rooted at its least indexed vertex by DFS; store number F[S] per exact support. Compute alpha1=sum_S F[S] and alpha2=(sum_S F[S] sum_(R subset complement S)F[R])/2 via the subset zeta transform. This retains multiplicities and avoids double counting.

Full exact results (exclude transitive P=1 from ratio and equality):
n | iso classes | max alpha2/alpha1 | nonzero equality classes | violations
2 | 1 | -- | 0 | 0
3 | 2 | 0 | 0 | 0
4 | 4 | 0 | 0 | 0
5 | 12 | 0 | 0 | 0
6 | 56 | 1/2 | 0 | 0
7 | 456 | 2/3 | 0 | 0
8 | 6880 | 1 | 1 | 0

62,422 one-site extensions were checked; canonicalization uses exact integer masks (all n<=8). At n=8 the unique nontrivial equality class is the ordered join of two strong fours, with row masks [8,1,3,6,143,31,63,111], giving P=(1+2z)^2. The n=9 witness above therefore proves the sharp first failure at 9. The archive's claimed maximum ratio 1 at n=7 is also corrected to 2/3 (a triangle plus strong four).

## Scope and connections
This is an exact combinatorial obstruction to the naive Euler/simplex packing inequality, not a disproof of a restricted strong-only inequality. The peer's [rooted SCC decomposition](https://github.com/eliottcassidy2000/each-problem/commit/7fcf892fd8d24dd20e53c242ece67c5d7aa8d6be) gives the appropriate product register; [minimum-triangle backbone](https://github.com/eliottcassidy2000/each-problem/commit/f5e52f58e0b129089412c9b83fa5c96fcfca327e) handles a single SCC separately. Three archive lenses: [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [hidden simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The precise next question is the least strong order with alpha2>alpha1, or a sharp connectivity-sensitive bound. No Chan–Pak resolution.
