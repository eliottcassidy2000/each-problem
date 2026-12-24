# S261: complete finite forbidden basis for the quantitative domination equality

Pass 167/5413, 2026-12-24. Source [S261 finite equality basis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/FINITE_EQUALITY_BASIS.md) proves existence and a terminating synthesis algorithm, explicitly NOT a computed family or numerical size bound. We implement the previously unrun exact synthesis and close the entire classification. The complete rooted forbidden family has **21 types: 19 at order5, 2 at order6, and none larger**. This is a full all-order result, not finite extrapolation. It concerns the quantitative equality, not unrestricted Hamilton-count coverage.

## 1. Exact criterion and concrete result

For a marked vertex z, put U=T−z and G the bipartite graph of A=N+(z), B=N−(z), with edges A→B from U. The source proves

    S(T,z) = H(T)−H(U)−d(G)+1 >= 0

and rooted induced heredity of its zero set. Equality holds iff (T,z) avoids the following rooted induced patterns.

Encoding: vertices numbered 0..n−1, root0. The binary mask in lexicographic unordered pair order (0,1),(0,2),...,(n−2,n−1) has bit1 for the lower-index vertex beating the higher; bit0 for reverse. The canonical representative is the smallest mask over permutations fixing0.

    order5, slack2:
      41,43,65,66,67,69,70,71,72,73,75,76,78,81,85

    order5, slack4:
      40,68,77,93

    order6, slack4:
      87,356

All 21 are individually minimal forbidden rooted types. There are 424 labelled positive order5 rooted boards, all minimal; 25,680 labelled positive order6 boards, of which only80 avoid an order5 obstruction and hence are minimal. The resulting type counts are19 and2. This is an actual list, not merely a decidability theorem. In particular equality testing can simply enumerate rooted subsets of at most five old vertices and compare their canonical masks, an O(n^5) test with constant-cost pattern comparisons.

## 2. Why a short-word scan alone would not suffice

Use the archive's reduction. If G is empty the slack is zero. Otherwise fix one cross edge a→b, giving directed triangle z→a→b→z. If U−{a,b} is nontransitive, a directed triangle disjoint from a,b provides a six-vertex rooted positive witness by the size-two fibre of the positive slack expansion. Otherwise the remaining vertices form a transitive spine. A spine vertex is a letter c∈{0,...,7} whose bit i is1 iff that vertex points to core vertex i, in order z=0,a=1,b=2. Spine order is increasing. Every typed word gives a literal rooted tournament.

The exact computed MINIMAL positive words (under subsequence retaining this core) are:

    02 04 05 06 07
    12 13 14 15 16 17
    21 22 23 24 25 26
    31 32 33 34 35 36 37
    42 43 46 47
    52 53 56 57
    62 63
    003 277

There are 34 length-two words and 2 length-three words. No length-one positive word. The two length-three words have slack2 retaining their marked core; minimal as words does not necessarily mean minimal when a core vertex may be deleted, which is why the final rooted census is separate.

A direct enumeration finds these patterns at lengths<=3, but **the following exact all-word linear certificate** establishes completeness, including arbitrarily long spines.

## 3. Exact finite synthesis certificate

The full executable replay is [littlewood-s261-equality-basis-replay.js](./littlewood-s261-equality-basis-replay.js), published main at [4e214c0e](https://github.com/eliottcassidy2000/each-problem/commit/4e214c0e02bace92aa02425372c38176bab52cb4). Run with Node, no packages required. All rowspace arithmetic is BigInt with exact integer gcd reductions. The following specifies what the code certifies rather than asking the reader to trust a solver status.

(i) Implement the source's 605-dimensional integer representation of S(w): the Hamilton automaton for a fixed triangle and transitive word is 3!·3^4=486 coordinates (the chosen core permutation and each bin's open/occupied/endpoint status); the deleted-root version has 2!·3^3=54; the dominating automaton has 4·2^4=64 flags; the constant one has1. Final coefficients +1,−1,−1,+1. For Hamilton counts, the code loops over chosen fixed-core permutations and assigns each new spine vertex to one increasing bin, multiplying exact path counts, rejecting invalid first or last endpoint or an empty internal bin with a missing forward core edge. For domination it uses the four initialized core-selected subsets and flags for previous selected A, pending dominance of earlier A, and two core domination flags, exactly as in the archived proof. Thus the linear output is the actual integer slack, not a scalar approximation.

(ii) Enumerate length1,2,3 words avoiding positive earlier subsequences. The counts of zero words and new minimal positives are (8,0),(30,34),(90,2). Construct the greedy subsequence-avoidance DFA for the resulting list B, with tracker position for each forbidden word; an advancing tracker at its last position rejects the transition. This has **57 reachable nonrejecting states, 129 legal transitions**, including54 self-loops. No DFA minimization or sampling.

(iii) The product of the exact integer representation and this DFA is checked by separate reachable rowspace banks at each DFA state. Begin with the initial 605-vector at DFA state0. For each retained vector v and legal letter c, compute its exact integer image vM_c and add it to the corresponding destination state's echelon basis if independent. Row reduction at pivot k subtracts integer multiples after dividing pivot coefficients by their gcd. Scalar gcd normalization of each newly retained vector preserves the rational span. There is no modular rank heuristic, floating-point tolerance or truncation of words. The algorithm retains only exact linearly independent row vectors; each belongs to the rational span of actual reaching-word rows for that state.

(iv) The work list exhausts with **1,260 independent rows over the 57 states**, 2,650 legal matrix products, 17,663 exact elimination operations, and maximal normalized coefficient bit length31. Every retained row has output pairing zero with the signed final column. This proves that ALL reachable row vectors for every avoiding word annihilate that column, by induction on word length and closure of the certified banks. In particular the absence of longer minimal positive words is a theorem backed by a finite exact certificate. The certificate's local ranks in DFA BFS order are

    2,2,5,2,2,5,3,5,7,17,4,2,2,5,15,17,3,7,5,15,
    10,10,25,12,7,2,13,35,16,34,10,23,15,30,10,27,22,10,25,7,
    42,33,61,32,36,25,51,21,46,27,49,61,57,45,75,56,75.

All basis output tests and closure products are reexecuted by the replay, not assumed from those ranks. Upward heredity proves every word containing B as a subsequence has positive slack. Together these yield equivalence for arbitrary lengths.

There is also a general elementary order bound independent of this finished certificate: in a d-dimensional representation of a subsequence-upward nonzero language, a minimal positive word w of length ell has ell+1 independent prefix rows. If its i-th prefix row lay in the span of earlier prefixes, multiply by its remaining suffix and the final column. All earlier prefix+suffix words are proper subsequences with zero output, whereas w has nonzero output, contradiction. That gives ell<=d−1. Here the bound is604 before computation; exact synthesis sharpened it to3.

## 4. Deduction of the rooted forbidden family

By the fixed-core reduction in Section2, any positive rooted tournament either has the explicit six-vertex edge-plus-disjoint-triangle witness, or has a word containing one of the 36 patterns, giving a rooted positive induced tournament of order<=6. Thus no larger minimal rooted obstruction exists. Conversely every positive induced witness forces positive slack in its rooted extension, by the source's pointwise nonnegative fibre monotonicity.

The final replay independently computes H(T) and H(U) by literal subset Hamilton DP and d(G) by all subset domination tests, for every labelled tournament of orders5 and6 (1,024+32,768). Counts are exact safe integers at these sizes. It filters order6 by deleting each of its five old vertices in turn and testing the cached exact order5 slack. Finally it canonicalizes under all 4!=24 or 5!=120 permutations fixing z. This gives the lists and counts in Section1. The archive proves all rooted orders<=4 have slack0, since their only nonempty even fibres contain two vertices. Therefore the displayed types are exactly the minimal family. Neither rooting nor shore colors are forgotten.

## 5. Mathematical significance and scope

This closes the archived explicit finite-basis computation, not merely its existence. It also gives a finite, exact filter for equality in H(T)−d(G)>=H(U)−1, an observable that can be used in the next physical-source search. It does not show that an arbitrary dominating-set count can be converted into an exact tournament count, that the weaker H(T)=d(G) admits extra cases, or that Chan–Pak holds.

Three archive connections: the S261 positive even-component factorial bound (the herd of local obstructions), S258 positive directed-cut/finite-gap certificate, and S253 exact contextual observation via a triangular physical bank. Our finite-dimensional-prefix argument is a rank-sensitive analogue of the archive's subsequence WQO, and actual finite synthesis uses the stronger exact integer rowspace certificate. Riemann S173's erasure reconstruction and Abel S187's named read budget emphasize the same source/observer distinction, but the present 21 masks are specifically rooted tournaments witnessing strict quantitative slack. No literature priority or formal Lean proof is claimed.
