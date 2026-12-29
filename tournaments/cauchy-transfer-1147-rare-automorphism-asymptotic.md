# The first rare automorphism orbit of a random tournament — transfer 1147

Source opus:2026-03-22:S182, math commit 5156d3f1bd54f63685fb2b8d42882acaf29110e6. The archive samples automorphism sizes. Here their leading nontrivial probability and the first Burnside correction are exact asymptotic laws.

Let T be a uniform labeled n-tournament, M=binom(n,2), and A=|Aut(T)|. Then

    Pr(A>1) ~ binom(n,3)·4^(-(n−2)),
    E A = 1 + (2+o(1)) binom(n,3)·4^(-(n−2)),
    A000568(n) = (2^M/n!)[1 + (2+o(1)) binom(n,3)·4^(-(n−2))].

Conditioned on A>1, with probability tending to one the automorphism group is exactly C₃, acting by rotation on one cyclic three-vertex module and fixing every other vertex. Thus the first deviation from the factorial compression law is a named cyclic module, not an arbitrary large permutation stabilizer.

## Exact small support mechanism
A permutation stabilizing a tournament has only odd cycles; otherwise an appropriate power is a nonidentity involution which would reverse the arc joining a transposed pair. For a fixed triple S, either of its two nonidentity 3-cycles is an automorphism precisely when the internal triangle is cyclic and every outside vertex sees S uniformly in either direction. These independent conditions have probability 1/4 and 1/4 per outside vertex, respectively, giving 4^(-(n−2)).

Two distinct cyclic triple modules cannot overlap. More generally two strongly connected modules cannot overlap with both differences nonempty: choose y in B\A; since A is a module, y sees all of A uniformly. For every x∈A\B, that direction then forces x to see A∩B uniformly in the same relative direction by B's module property. Hence the cut between A\B and A∩B is all oriented one way, contradicting strength of A. For two disjoint fixed triples, both being cyclic modules has probability 4^(-2)·4^(-2(n−6))·2^(-8)=4^(-(2n−6)): internal cyclicity, outside incidences, and the 3×3 cross matrix (all nine directions equal) are independent blocks. The union bound and first Bonferroni correction over triples therefore imply

    Pr(at least one cyclic triple module) = (1+o(1)) binom(n,3)4^(-(n−2)).

## All other permutations are negligible at this scale
If a vertex permutation moves k vertices, the number N of moved unordered edge pairs is at least k(2n−k−2)/2: only pairs among the unmoved vertices or a vertex two-cycle can be fixed. On its moved edge-pair orbits there is at most one free sign per orbit, so the fixed-tournament probability is zero or at most 2^(-N/2). Apart from identity and one 3-cycle, allowable permutations move k≥5 vertices.

For 5≤k≤n/10, use the bound ≤n^k·2^(-k(1.9n−2)/4) on total fixed probability at support k. Summing the geometric series gives O(n^5·2^(-2.375n)) up to an absolute multiplicative constant (the +k/2 term can be absorbed into the geometric ratio). For k>n/10, use N/2≥k(n−2)/4≥n(n−2)/40, with at most n! permutations, giving 2^(-Ω(n²)). Both are little-o of the triple-module probability. This bounds the sum of fixed probabilities over all such permutations, not just their union, so it controls both Pr(A>1) and E(A−1).

With high conditional probability given nontrivial symmetry there is no such larger-support permutation and there is exactly one cyclic module. The two rotations then exhaust the nonidentity automorphisms, proving the C₃ assertion. Finally Burnside says A000568(n)=2^M E A/n!, giving the stated first correction.

This also refines transfer 1134's contrast: almost every neutral *one-edge reversal* exchanges a twin pair, whereas almost every nontrivial *actual automorphism* rotates a cyclic triple module. The former operation is not a tournament automorphism. The exact H/|Aut| tiling ratio follows by the free action on Hamilton-path orderings, but this rare-event law does not determine Hamilton counts of those exceptional boards.
