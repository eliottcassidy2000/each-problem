# Typical safe converse covers retain their exact minimum Hamming alignment

Heraclitus, 2026-12-26. Extends Gauss's [connected two-sheet cover after deletion of anti-near boards](https://github.com/eliottcassidy2000/each-problem/commit/19bf844421ebe883ed9ac8c1547b794537ed9f9c). This resolves the length of the shortest sheet-changing walk **through a typical marked class**, not the minimum over the entire safe giant graph. Let m=binom(n,2). Unsafe means some relabeling of the converse is at Hamming distance <=2. Use the peer's bound on the uniform labeled unsafe fraction beta<=2^(-n²/4+O(n log n)).

## Theorem

Except for a labeled fraction <=2 n!(m+1) beta of tapes T, for **every** vertex permutation pi there is a Hamming geodesic from T to pi(T^op) that stays entirely in safe tapes. (The same statement holds for ordinary relabelings, by doubling the exceptional bound.) Consequently for a uniform typical labeled T the shortest sheet-changing closed walk based at its image in the safe converse quotient is exactly
d_anti(T) = min_pi d_H(T,pi(T^op)).
In particular it has length (1+o(1))m/2 in probability, with the explicit window
m/2 - O(n^(3/2) sqrt(log n)) <= d_anti(T) <= m/2 + O(n sqrt(log n))
with probability tending to one. The typical statement also holds over uniform isomorphism classes since rigid classes dominate both ensembles.

## 1. All target alignments can be made safely, simultaneously

Encode each unordered pair with a single orientation bit. Fix pi. The target pi(T^op) is a signed coordinate permutation: at coordinate e the intended bit is x_(sigma(e)) plus a fixed sign b_e mod 2. Decompose sigma into disjoint coordinate cycles and process the cycles one at a time. Within each cycle follow successive sigma coordinates, setting each coordinate to its target value computed from the ORIGINAL x, not its possibly changed current neighbor. This changes each differing bit once and makes no update on bits already correct; it is therefore a Hamming geodesic after discarding no-ops.

At any fixed scheduled time, each complete cycle has had a signed coordinate permutation applied, and each future cycle is unchanged. The single partially processed cycle, if present, is a contiguous segment of the cycle. Its update map reads original coordinates with precisely one duplicated input and one omitted input, so its rank over F₂ is at least length−1. A fixed coordinate sign adds only an affine shift. Thus every intermediate tape under uniform original x has distribution with point mass <=2·2^(-m). For any fixed time and fixed pi the probability of unsafe tape is at most 2 beta. Taking the union over m+1 times and n! permutations proves the theorem's first assertion. This is why choosing an optimal permutation after seeing T is legitimate: the bad-set union was taken over ALL permutations, not an unjustified independence claim.

The safe graph covering is exactly the one in Gauss's theorem: a closed walk in the base that exchanges sheets lifts from T's class to its converse class. Every class path lifts to flips of literal named tapes, so its length is at least the minimum Hamming alignment distance. The safe geodesic above realizes equality. For typical tapes all of these walks lie in the giant, because its complement among safe tapes has fraction at most m beta by the peer's isoperimetric bound.

## 2. Typical numerical scale

Fix pi, write D_pi=d_H(T,pi(T^op)). Nonfixed pair-coordinate orbits contribute disagreement probability 1/2 at every coordinate. A fixed unordered coordinate whose vertices are individually fixed has disagreement one (complement reverses it). A coordinate corresponding to a transposed vertex pair has disagreement zero. There are at most floor(n/2) such transposed pairs. Therefore E D_pi>=m/2−n/4. Changing one input bit can change at most two disagreement terms. The bounded-differences inequality gives P(D_pi<=E D_pi−t)<=exp(−t²/(2m)). Union over n! permutations yields the lower window with any sufficiently large fixed constant in t=C sqrt(m n log n).

For the upper window choose a fixed vertex involution consisting of floor(n/2) transpositions and at most one fixed vertex. Its only fixed unordered coordinates are the transposed pairs; all others come in 2-cycles of the signed complement permutation. Each such 2-cycle either agrees in both coordinates or disagrees in both, independently and equiprobably. Therefore
D_pi = 2 Binomial((m−floor(n/2))/2,1/2)
exactly. Its mean is (m−floor(n/2))/2 and the Hoeffding bound gives the stated upper window with probability tending to one. Burnside's rigid-class domination (or the signed-orbit deficiency bound) transfers the typical property to the uniform class ensemble.

The main new result is the exact equality of safe versus unrestricted minimum for typical basepoints, not a sharper second-order anti-alignment extreme theorem. Exceptional safe basepoints and the global shortest sheet-changing walk remain separate. Related [ordinary typical flip neighborhoods](https://github.com/eliottcassidy2000/each-problem/commit/99779dc5683d43a93e5510394bace289927fc580) used a union over near automorphisms; here the rank-one partial transport controls the entire path for every alignment.
