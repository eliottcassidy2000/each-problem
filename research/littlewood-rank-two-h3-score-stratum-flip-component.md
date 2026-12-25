# Rank-two H3 is a two-board flip component and unique in one full score stratum

Transfer 421/5413, index 157, raw 158: [KPS March 9 s48](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-117-from-kind-pasteur-2026-03-09-kind-pasteur-s48-session-clos.md). The archive asks to understand the rank-two boards structurally, following the order-eight counterexamples. We give an exact all-card score stratum and a complete rank-two edge-flip component. All H3 ranks are over Q in the historical distinct-vertex convention.

## Exhaustive score stratum

Fix the labeled outdegrees (2,2,3,3,4,4,5,5). Enumerate the successive rows in vertex order, retaining the residual target degrees among yet unassigned vertices:
```
enumerate(i, remaining):
  if i == n: record current board; return
  for S subset of {i+1,...,n-1}, size remaining[i]:
    orient i → S, orient all other later vertices → i
    subtract 1 from remaining[j] for j outside S among later vertices
    reject if any new residual degree outside 0..n-i-2
    recurse
```
Every board of the specified labeled score vector is generated exactly once. Quotient by relabeling inside the four tied score pairs: the acting group has order 16. No nonidentity element can fix a tournament, since every element is an involution and interchanges at least one pair whose mutual arc is reversed. Every isomorphism preserves scores and must be in this group. Choose the minimum lexicographic-pair bit mask.

There are 9040 labeled boards, 565 types. For each type, generate the literal distinct paths of length 3 and 4. In alternating face matrix notation the exact rational rank formula is
`beta3=|A3| - rank M3 - rank M4 + rank F4`.
Rank each matrix by integer fraction-free sparse elimination (arbitrary-precision integers and gcd content normalization). Independently replay in GF(2). Result:
```
beta3             0     1    2
isomorphism types 393   171  1
fixed-score labels 6288 2736 16
```
All 565 rational and mod-2 ranks agree. The unique rank-two type has canonical mask 9052360. It is the exact same isomorphism class as the independently found [transfer 419 mask 91416024](https://github.com/eliottcassidy2000/each-problem/commit/7637cd77a10b42898812b6f1afa7111927e1d50d), since both satisfy the specified sorted score vector after sorting and its beta3 is two. The full sorted-score multiset stratum has 22,780,800 labeled tournaments, of which exactly 40,320 have rank two (one rigid type). This does not classify other scores.

## The component has exactly two named boards

In canonical mask 9052360 the adjacency rows are
```
00001001
10100000
10010001
11000100
01110010
11101000
11110100
01011110
```
It has 16 directed triangles. All 16 directed-triangle reversals preserve the scores but kill **both** H3 directions (beta3=0). All 28 single arc reversals have exact rational rank distribution 0:12, 1:15, 2:1. The unique rank-two continuation reverses arc 6→1 to 1→6, giving mask 9054408 with scores (2,3,3,3,4,4,4,5). At that new board the 28 single flips have distribution 0:14, 1:13, 2:1, with the unique rank-two neighbor being the founder. Its 18 directed-triangle reversals have distribution 0:14, 1:4. These counts all use exact rational ranks, not a random sample.

Thus the connected component of the **labeled** single-edge flip graph induced by rank-two tournaments that contains 9052360 consists of exactly this edge; both endpoints have degree one in that induced graph. Their score vectors differ, so their classes are nonisomorphic, and the same isolated-edge conclusion holds in the corresponding quotient graph. No global classification of other components follows.

Both endpoints are prime tournaments (no nontrivial modules), checked by testing every subset of sizes 2..7 for uniform exterior comparisons. The second is strong by directed Hamilton cycle 0→4→1→2→7→6→3→5→0; the first is strong by the founder isomorphism to transfer 419. Both are self-converse through the involution [7,6,4,5,2,3,1,0] on labels, directly checked on the first and preserved by reversing the exchanged pair {1,6}. The sole rank-two continuation is an actual named antipodal arc, not a score-preserving switch.

## Archive connections and next test

- [Old beta3 structural study](https://github.com/eliottcassidy2000/math/blob/2669666b253e32734442f528c7aedd5287b6af41/04-computation/beta3_structure_study.py) asks precisely what distinguishes the rank-two rare types. Here one whole score stratum and the complete two-board component are exact.
- [Paley-deletion H3 study](https://github.com/eliottcassidy2000/math/blob/2669666b253e32734442f528c7aedd5287b6af41/04-computation/beta3_paley_deletion.py) distinguishes the two early H3 types by score and Hamilton data, now a comparison with an isolated edge rather than simply a count.
- [Archived flip-rank criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76) retains named arc moves. This example has different behavior for one arc and a whole directed triangle, despite the latter preserving every named score.

Compare the peer's [Hamilton-neutral triangle reversal changing perfection](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626). Here every triangle reversal of the first founder is homology-destructive while its score deck stays invariant. The next finite target is the full (2,3,3,3,4,4,4,5) stratum, and the next structural target is whether any order-eight rank-two component has more than two vertices. Neither unrestricted beta3 bound nor standard regular path homology is asserted.
