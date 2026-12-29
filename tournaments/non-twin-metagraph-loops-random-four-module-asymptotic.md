# Non-twin metagraph loops: a four-vertex module controls the random asymptotic

The [rooted edge reversal theorem](https://github.com/eliottcassidy2000/each-problem/commit/99d2106f74cfeb5b08eb99188d2b13092dd835b4) characterizes fixed *rooted* labels. A loop in the simple class projection only requires T≅T^e and allows the relabeling to move the named edge e. The two notions differ. Call e a non-twin loop arc if T≅T^e but its endpoints are not twins.

For a uniform labeled tournament T on n vertices,

    Pr(T has a non-twin loop arc)
       ~ (3/8) binom(n,4) 2^(−3(n−4)).

With conditional probability tending to one, there is one strong four-vertex module and exactly its two diagonals are non-twin loop arcs. This is not a count of parallel edges between different tournament classes.

## What the relabeling can do

On each orbit of unordered pairs under a permutation σ, propagating the arc orientations imposes one parity equation: the number of mismatches on that orbit is odd precisely if return swaps the two endpoints. A vertex cycle of even length contributes exactly one such orbit, the antipodal pairs. Two distinct vertex cycles cannot swap their vertices, and within one vertex cycle only the antipodal orbit swaps. Thus σT=T^e can hold only if σ has exactly one even vertex cycle and e is in its antipodal orbit.

If the even cycle has length two, the antipodal orbit is the marked pair, so the rooted theorem implies twins. If the support consists of one four-cycle, every outside vertex sees all four sites identically. The ordinary sides of that permutation cycle form a directed cycle (either sense), and the two diagonals are free up to singling out the required mismatch. Conversely, a directed four-cycle with arbitrary two diagonals supports a non-twin flip on either diagonal: rotate one step or rotate the opposite way, as appropriate. The endpoints of either diagonal see an intermediary differently, so are not twins. There are 3 undirected four-cycles, 2 directions, and 4 diagonal tapes; a directed tournament cannot contain two distinct directed four-cycles on the same four vertices, since the two undirected cycles share two edges with incompatible relative directions. Thus precisely 24 of 64 internal orientations qualify.

Every other witness to a non-twin flip moves at least six vertices: support size five cannot have a unique even cycle of length at least four and no other nontrivial even cycle.

## Error terms

For a fixed σ and e, there are at most 2^c possible T, where c counts its unordered-pair orbits (pick one starting sign per orbit; closure may disallow it). If σ moves m sites and has r moving cycles, cross edges to the n−m fixed sites lose (m−r)(n−m) binary choices. For a witness with m=6,...,15 the unique even cycle has length at least four and all other moving cycles have length at least three, so m−r≥5. For m≥16, the total number of fixed pair coordinates is at most binom(n−m,2)+m/2. Every remaining orbit needs at least two coordinates, giving loss at least m(n−2)/4. Summing n^m permutations and O(n²) choices of e makes all these exceptional probabilities O(n^18 2^(−4n)), by a geometric bound on the large-m tail.

For a named four-set, probability of uniform outside incidence and one of the 24 internal orientations is (3/8)2^(−3(n−4)). In the second Bonferroni term, two overlapping distinct modules force each outside vertex to be uniform to their union (size 5–7), costing at least 4(n−7) bits. Disjoint four-sets cost at least 6(n−8) bits from vertices outside both. Summing over all pairs of four-sets is lower order. This establishes the asymptotic and the conditional uniqueness assertion.

## First nonmodule witness

There is no such witness on ≤5 sites, by the permutation classification. On six sites number 0,...,5 cyclically, point differences 1 and 2 forward and choose the antipodal arcs 0→3,1→4,2→5. Rotation by one changes just 03, whose endpoints are not twins. None of the fifteen four-sets is a module (the full six-site mask is 32487 in increasing unordered-pair order). This gives a literal nonmodule witness at six. A four-site replay finds 40 boards with no non-twin loop and 24 with exactly two.

Archive lenses: [separating a coarse exclusion from a residual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22172-L22179); [named owners distinguish invisible duplicates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55878-L55885); [packet profiles versus a coarsened base](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L72032-L72039).
