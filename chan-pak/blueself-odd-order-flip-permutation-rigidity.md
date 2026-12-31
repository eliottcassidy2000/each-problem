# Exact odd-order flip permutations in a blueself chart

Use the [blueself construction](https://github.com/eliottcassidy2000/proven-conjectures/commit/a4c874e54afd9d402f94baf94a9dcbd329a11819). Fix a directed Hamilton backbone order on n=2m sites; τ is its reversal, and F flips exactly the nonbackbone arcs. Among permutations π of odd order commuting with τ, the following conditions are necessary and sufficient for an oriented GS chart with this backbone and π:T→F(T):

1. π has exactly two m-cycles (thus m is odd), exchanged by τ.
2. The n−1 backbone edges meet each unordered-pair orbit of π exactly once.

When these conditions hold the orientation is unique for the specified backbone and π. There are no odd-order commuting flip permutations when 4 divides n.

Proof: on any unordered-pair orbit π has odd length and its return does not interchange the two vertices. Consistency of propagation requires an even number of nonbackbone reversals there. Thus each orbit contains an odd positive number of backbone edges, and the number of orbits is at most n−1.

Commutation makes τ permute the cycles of π. It cannot fix a cycle setwise, since the centralizer of a single odd cycle on its support consists of its rotations and has no nontrivial involution, whereas τ fixes no vertices. Write the paired cycle lengths as L_1,...,L_d, with sum m. Within all the cycles there are m−d unordered-pair orbits (within each odd cycle, indexed by folded distance). Between each pair of equal cycles there are an additional L_i orbits, summing to m. Between any distinct paired blocks i and j there are four sets of bipartite pairs, each with gcd(L_i,L_j) orbits. Hence the exact total is n−d+4 sum_(i<j) gcd(L_i,L_j), at least n−d+2d(d−1)>n−1 when d>=2. Thus d=1, and the total is exactly n−1, making every orbit meet the backbone once.

Conversely, prescribe each backbone edge forward and propagate around its orbit, reversing at every target pair not on the backbone. The orbit has odd length and exactly one backbone edge, so propagation is consistent and uniquely defines T. The chart is GS: conjugating the propagated orientation by backbone reversal and then conversing it leaves the prescribed backbone and all propagation conditions unchanged (τ commutes with π and preserves backbone pairs), so uniqueness gives the required reversing action. The construction in the cited proof attains this case for every odd m, including m=1.

This classifies odd-order commuting witnesses only; it does not claim all witnesses have odd order, or classify the even-order case.
