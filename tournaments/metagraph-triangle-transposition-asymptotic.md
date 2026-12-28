# Transfer 1250: exact leading triangle census for the ordinary and folded arc-flip metagraphs

Source [Opus March 23 S203](https://github.com/eliottcassidy2000/math/commit/6694aab138f5443087a26e1d64bf0868157b6c0c) mixes the same-type arc-flip convention (blue if both classes have the same self-converse status) with physical grid-symmetric complement lines. Here we fix the former graph, simple and loopless, and count every triangle rather than inferring clustering from the mean degree. This is not the physical complement-line graph: the latter already has a black triangle on S202's order-five nodes 3,4,5.

Let M=binom(n,2) and V_n be the class count (ordinary or converse-folded, as appropriate). Then the number of triangles satisfies

    Tri_n / V_n = M(n−2) 2^(-n+2) + O(poly(n) 2^(-2n)).

The same leading term holds for triangles in the same-type blue arc-flip subgraph, since all triangles contributing to the leading term are on non-self-converse classes. In particular average local triangle count goes to zero, despite rapidly growing absolute triangle counts. The result is not a fixed-radius local cube asymptotic extrapolated from n<=8.

## 1. Short signed relabelings: the error bank

The edit-distance quotient identifies labelled tournaments by ordinary relabeling, or by relabeling plus converse. Write d(T,gT) for Hamming arc distance. Call T exceptional if some g other than identity or an ordinary transposition has d(T,gT)<=6. The sum of probabilities of those events over g is O(poly(n)2^(-2n)) for uniform labeled T.

Indeed for an ordinary permutation with 3<=s<=8 moved vertices, each fixed outside vertex has an independent contact word on the moved vertices. If c is the number of moved cycles, a word invariant under the permutation has only c free bits, losing s−c>=2 bits. At most six outside words can be noninvariant if the total distance is <=6. Choosing those outside vertices and ignoring their constraints yields the stated bound after the polynomial number of small-support permutations. For converse and s<=8, all the pairs of fixed vertices reverse, so the event is impossible for large n.

For s>=9 the number R of moved unordered pairs is >=s(n−2)/2. The number of unsigned pair orbits on those R sites is <=R/2. For a fixed set of at most six discrepancies, give one orientation bit per moved orbit and propagate around the orbit under the signed permutation action. Thus the probability is <=O(M^6)2^(-R/2), including converse (fixed pair restrictions only reduce it). Summing over at most n^s permutations gives O(poly(n)2^(-2n)), since n·2^(-(n−2)/4) tends to zero and s starts at 9. This is the same orientation-propagation mechanism as the earlier degree-defect census.

On a nonexceptional board there is at most one ordinary transposition with d<=3. Otherwise the product of two distinct such transpositions is a nontransposition with d<=6 by the triangle inequality. All such boards have trivial stabilizer, including under converse, since no ordinary transposition fixes any tournament.

## 2. Local exact triangle law

Every three-cycle of distinct quotient nodes through [T] lifts to three actual bit flips from T to gT. Its net Hamming change is odd and <=3. Identity is impossible. Thus if T is nonexceptional, only its unique possible transposition τ at distance 1 or 3 can close such a walk. No other g can identify the intermediate chart vertices either: those lie within radius two of T, so any identifying g has distance <=4 from T, and any ordinary transposition at such a distance has odd distance <=3.

Let τ exchange u,v. Its coordinate action swaps {u,w} with {v,w} for every outside w and inverts the singleton edge f={u,v}. The disagreement set is f together with both coordinates of every swapped pair where w distinguishes u and v.

- **Distance 1 (twins).** The net flip is f. Any three-flip path with distinct quotient vertices must have form e,f,e where e differs from f: placing f first or last produces a repeated quotient node. If e is a coordinate fixed by τ, the two internal vertices are the same class. For each swapped coordinate pair {e,e'}, the two internal classes are distinct and give exactly one triangle, independent of choosing e or e' first. Thus exactly n−2 triangles through [T].
- **Distance 3 (one distinguishing outside vertex).** The discrepancy set is {f,e,e'} with e,e' swapped. Three flips must use all three. The subcube has four quotient vertices: root, {f}~{e,e'}, {e}~{f,e}, and {e'}~{f,e'}. The root is joined to all three, and the {f} vertex to both others, but those two are not adjacent. Thus exactly two triangles through the root. The six flip orders give precisely these two.
- **No close transposition.** There is no triangle.

This analysis uses actual simple adjacency rather than counting all flip words with multiplicity. A direct finite replay of affine involution quotients with h=1..5 swapped coordinate pairs gives h rooted triangles for distance one and exactly two for distance three in every case.

## 3. Probability and class weights

For each fixed vertex transposition, the number of outside distinguishing vertices is Bin(n−2,1/2). Thus the probabilities of distances one and three are respectively 2^(-(n−2)) and (n−2)2^(-(n−2)). The exact local law gives the expected rooted triangle incidence

    M [(n−2)2^(-n+2) + 2(n−2)2^(-n+2)]
    = 3M(n−2)2^(-n+2)

up to O(poly(n)2^-2n), by the exceptional bound and the crude M² cap on triangles through any class.

To pass from uniform labelled to uniform class weighting, multiply by the stabilizer size (under the appropriate action) and divide by its expectation. Each nonidentity stabilizer event lies among the exceptional nontransposition/signed events; ordinary transpositions never fix a tournament. Hence the expected excess stabilizer is O(poly(n)2^-2n), so the same error bound holds for the uniform class statistic, even when exceptional terms have nontrivial automorphism weight. Divide rooted incidence by three to obtain the theorem. The contributing nonexceptional board and all its triangle neighbors are non-self-converse, since a converse stabilizer on a board within one flip would give a forbidden signed relabel at distance at most two from T. This proves the same-type blue asymptotic.

## Archive relations

- [Second simple-metagraph degree defect](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/ramanujan-simple-metagraph-second-defect-weighted-tail.md): signed orbit propagation and class weights, but counts degree losses rather than three-edge walks.
- [Two local cube radii](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/weil_blue_metagraph_local_cube_radii_20261210.md): typical relabel shortcut distance has order n; the rare short displacement here is a different tail statistic.
- [First shortcut census](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/shannon_metagraph_first_shortcut_exact_census_20261210.md): keep swapped coordinate pairs and the lone inverted edge rather than treating them as independent bits.

Next test: the second asymptotic triangle correction from two simultaneous near transpositions, and the four-cycle defect relative to the cube. The former involves the joined relabel orbit partition, whereas the latter also retains genuine cube squares. No Hamilton extremality claim.
