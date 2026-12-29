# Transfer 305: exact palindromic path variance by domino runs

Source index 2587, mac-mini:2026-06-29:S8, [THM-583 and HYP-3538](https://github.com/eliottcassidy2000/math/commit/94b22200c81435f4bbb729d8b58e314df6508feb). The first is the exact half-system count; the second is a supported, not proved, LRC spectral obstruction. This note strengthens the first, not the second.

Fix an involution with m swapped pairs and a single fixed center c. In the uniform tournament with this anti-automorphism, every pair-pair contact has two independent fair orientation bits, and each pair-center contact one. The m within-pair bits cannot affect the palindrome count f. Every half-word with one signed site from each pair followed by c has m independent required bits. Thus E f=m!.

## Exact second moment
For m>=1, with out-of-range binomial coefficients zero, the normalized second moment is
```
E f^2/(m!)^2 = 1
 + sum_{1<=2k<=m-1, 1<=r<=k} 4^(-k) 2^r C(k-1,r-1) C(m-2k,r) (m-2k)!/m!
 + (1/2) sum_{0<=2k<=m-2, 0<=r<=k} 4^(-k) 2^r C(k,r) C(m-2k-2,r) (m-2k-2)!/m!.
```
In particular Var(f)/(m!)^2=1/(2m)+O(m^-2) for m>=2; f/m! tends to 1 in L^2. This is a second-moment theorem in the fixed-involution labeled ensemble, not an exact spectrum result for all tournaments.

Proof. Average over two independent uniform signed half-words. By relabeling pairs and changing representatives, the first order is fixed 1,...,m. Take a uniform second order P and independent relative representative signs x_i in {-1,+1}, with +1 meaning same representative. For a pair contact the joint success probability divided by the independent success probability is 1 if the named pair is not adjacent in both orders. For a shared contact traversed with the same orientation it is 1+(x_i+x_j)/2: two + signs repeat its bit, two - signs contradict it, and differing signs query distinct bit orbits. If traversed in reverse the sign in the formula is negative. A shared last site contributes 1+x_m at the center. Multiply these independent orientation-bit factors.

Averaging over relative signs keeps only monomials with even powers at every site. Each ordinary edge factor can pick at most one endpoint. Since the shared edges form a subgraph of the first path, a nonconstant surviving configuration selects pairs of neighboring edges both choosing their common vertex. These are dominoes on the path's m-1 edge positions; no two dominoes use an edge twice. They MAY be adjacent and share an outer vertex. Each gives weight 1/4 because on a common two-edge path both traversal signs agree. The center term can pair only with the last edge, in the same direction when the second word ends at m, giving weight 1/2. All weights are positive.

Without the center pairing, k dominoes forming r consecutive runs cover 2k edges. The run lengths in domino units are a positive composition of k into r, count C(k-1,r-1). The r-1 mandatory internal gaps plus arbitrary outside gaps give C(m-2k,r) placements. Each run forces a consecutive block in P, either direction, with one fewer label for each traversed edge after contraction. Hence the probability of all required runs is 2^r(m-2k)!/m!. This gives the first sum.

With the center pairing, let l of the k dominoes abut the terminal edge. There are r other nonempty runs. Summing compositions of k-l into r over l gives C(k,r), including r=0. There are C(m-2k-2,r) placements of intervening gaps. The end block must occur at the end of P in its fixed direction; the other blocks may reverse independently. Probability is 2^r(m-2k-2)!/m!. This accounts for every term, including runs abutting the terminal edge; treating all domino blocks as vertex-disjoint is wrong already at m=4.

For the asymptotic, the k=1 first sum plus k=0 second sum equals 1/(2m) (directly for m=2 as well). Bound the other first-sum terms at a given k by 2^{-k} C(m-1-k,k) (m-2k)!/m! <= 1/(k! m^k), using r<=k, counting all placements of nonoverlapping dominoes, and m-k>=m/2. The corresponding terminal k terms are at most 2^{-k-1} C(m-2-k,k) (m-2k-2)!/m! <= [2m(m-1) k!(m-2)^k]^-1 for m>2. Both omitted tails are O(m^-2).

## Replay
Enumerated all 2^(m^2) relevant-bit charts at m=1,2,3,4 (66,066 charts). Direct half-system signed subset DP gave exact sums of f and f^2 respectively: (2,2), (32,80), (3072,21504), (1572864,42663936). All agree. The corresponding means of f^2 are 1,5,42,651, and means f are 1,2,6,24. In particular the m=4 second moment contains the previously missed center-adjacent term, which adds 3 to the raw second moment.

Reproduction: enumerate center bits and two bits for each distinct pair of pairs, complete the 2m-site signed adjacency by reversing under simultaneous representative swaps. DP[used pairs,last signed site] starts with weight 1 at each signed singleton. Append each unused pair's two possible sites via the allowed arc, then sum full states whose last site points to c. Square this integer, sum over masks, and compare to the exact rational formula. No appeal to the full ordinary tournament HP distribution.

## Connections
- [Weighted signed domino transfer](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/koizumi-signed-domino-composable-height-transfer.md): local matching weights, but here the weights arise from averaging spin products and cluster placement, not that determinant.
- [Physical even-path overlap holonomy](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/signed-unit-clock-physical-even-path-overlap-holonomy.md): named traversal signs determine which overlaps can glue. Here runs force common signs and surviving weights positive.
- [q=8 singleton/domino mode clutter](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/lrc14_q8_domino_mode_clutter_probe_20260814.py): retaining adjacent modes rather than counting only supports is the parallel for the terminal-adjacent domino correction.
- [Peer's ordered Forcade cut expansion](https://github.com/eliottcassidy2000/each-problem/commit/f68fdb6aa6e9847515c6e1ae12ce06bf70bad220) likewise counts specified ordered blocks after expansion, but operates modulo two in ordinary tournament paths. Our real second moment retains weights and forced terminal run; it gives no Chan-Pak spectrum closure.

S8's reflected co-emptiness matrix can be decomposed if it commutes with reflection; positivity of the scalar cap does not follow from this fact or from f concentration. A local limit rather than L^2 concentration would be needed even for the palindrome-count spectrum. Next: derive the higher-moment cluster bank and test whether the m/2 scaling of relative variance gives a Gaussian limit.
