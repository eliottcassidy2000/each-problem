# S659 tournament deck derivative: the exact missing top-support polynomial

The [actual S659 derivative-carrier stub](https://github.com/eliottcassidy2000/math/commit/3ec691d9263be3c7b9d8a69859ae36a8addfe2f2) asks which part of Hamilton and cycle information is intrinsic to the vertex-deleted deck. There is an exact all-order derivative identity at the full symmetric-function level.

Use Grinberg–Stanley's [Rédei–Berge symmetric function Theorem 1.39](https://arxiv.org/pdf/2307.05569#page=14), whose actual theorem was read: for a tournament T, its U_T expands by disjoint directed odd-cycle collections, assigning weight 2 for each nontrivial cycle and p_l for its length; uncovered sites are p_1 factors. Thus
```
U_T = sum_F (prod_{C in F} 2 p_|C|) p_1^(n-|V(F)|).
```
Each family F occurs in precisely n-|V(F)| vertex-deleted cards. Its contribution in a card loses one p_1. Consequently
```
sum_{v in V} U_(T-v) = partial U_T / partial p_1 .
```
This is literal polynomial differentiation, not a finite-difference analogy. The ordinary unmarked vertex deck determines the entire derivative; integration in p_1 recovers all terms of U_T involving p_1. Its ONLY missing polynomial sector is the p_1-free piece, the full-support odd-cycle factor polynomial. Deck twins have identical proper-support typed odd-cycle packing counts, not just total Hamilton-path counts on their cards. The same argument for all m-deletion cards gives the higher partial derivative divided by m!.

Specialize each p_i to 1; the result is H via the Rédei–Berge evaluation. Thus if two order-n tournaments share a vertex deck, Delta H comes exclusively from vertex-spanning disjoint odd cycles. In particular:
* n even: the number of odd cycles in a full cover must be even, so Delta H is divisible by 4. For even n=6,8,10 only two cycles are possible, giving exactly 4 times the difference in full disjoint odd-cycle pairs.
* n odd: a full cover uses an odd number of cycles, hence Delta H congruent mod8 to twice the difference in Hamiltonian directed cycle count. For odd n<=7 only one cycle is possible, so equality holds exactly.
These are reconstruction consequences of the ordinary deck, not of extra deleted-score labels.

## Independent small census
Enumerate one representative per full labeling orbit, using all permutations and literal edge transport; for each vertex deletion canonicalize its induced tournament and sort the deck. Compute H by exact subset-ending DP. At n=3,4,5,6,7 the counts of non-singleton deck buckets and those that separate H are:
```json
[[3,1,1],[4,1,0],[5,1,1],[6,4,0],[7,0,0]]
```
At n=5 the nontrivial H collision has out-neighbor masks [16,9,3,5,14] vs [18,8,3,5,14] and H=15 vs13. Their deck equality was verified by literal canonical deletion. At n=6 four deck collision buckets have identical H; at n=7 all 456 classes have distinct decks in our exhaustive orbit run. This is a finite replay only. The missing sector theorem does not prove reconstructibility for larger n.

Three lenses: [full indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [marked-path jets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md), [cycle gas and connected corrections](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117). The source S659 contains a concurrent finite-field thread under the same session label; the present result addresses the explicitly claimed deck derivative lane and does not double-count the session. No general reconstruction or Hamilton spectrum theorem.
