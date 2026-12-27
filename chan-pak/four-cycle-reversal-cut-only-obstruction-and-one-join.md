# A three-gap deficit that requires a cross-cover join

Use the [four-pole gap controller](https://github.com/eliottcassidy2000/each-problem/blob/f16f5481369e744987306e938fe4b35ff03f7eb1/chan-pak/four-cycle-reversal-unordered-gap-type-deficits.md), with colours 0, 1, 2, 3 and the difference defined as before minus after reversal. The remainder is an arbitrary tournament. A cover consists of physically distinct paths, even if they have the same colour word.

## An obstruction to cut-only payment

Take two singleton paths of colour 2 and one path with word 023. This cover has four completions before and six after. Its only nontrivial refinements with at most four nonempty gaps have words {2,2,0,23} and {2,2,02,3}; each has zero completions on both sides. Refining both edges produces five gaps, which never contribute. Thus cut-only payment fails even on a five-vertex remainder; this is not a counterexample to the aggregate comparison.

## A uniform injective join for the zero-refinement family

More generally take the two colour-2 singleton paths and any directed path starting at colour 0 and ending at colour 3. Restrict to covers for which no one-cut refinement has a positive difference. Their difference is always -2.

Cut the long path immediately before its first colour 3, and join the two singletons in the direction of their connecting edge. The first colour 3 must have predecessor of colour 2: predecessors 0 and 1 would each produce a positive one-cut difference of 8, and a predecessor 3 would contradict first arrival. The output has path endpoint types 22, 02, 33, with difference +3. The lowest example 023 can instead use two cuts and the same join to obtain the types 22, 00, 22, 33 with difference +8.

This map is injective across the restricted family: the path beginning in 0 and the path beginning in 3 are the two pieces of the input long path, in that order, and the remaining path consists of the two original singleton vertices. Its outputs do not coincide with the previous one-gap payment images. The older 0-to-1 images have no colour-3 ending, the 1-to-3 images have no colour-0 beginning, and the 0-to-3 images always contain a 00 path. Our image misses each of these tests. Each output therefore pays its own -2 with one unit left, without reusing any of those receipts. Other multi-gap deficits may still compete for these resources.

## Exact local counts

The counts are direct: enumerate the 24 permutations of the four poles and the injections of the named paths into their five gaps. In an occupied gap check only the beginning and ending contacts; in an empty interior gap check the pole arc. With the notation ab for the ordered endpoints of a single path, the relevant values are:

| Named cover endpoint types | Before | After |
|---|---:|---:|
| 22,22,03 | 4 | 6 |
| 22,22,00,23 | 0 | 0 |
| 22,22,02,33 | 0 | 0 |
| 22,22,00,33 | 8 | 0 |
| 22,22,01,33 | 8 | 0 |
| 22,02,33 | 10 | 7 |
| 22,00,22,33 | 8 | 0 |

A bounded check over ordered colour words of total length at most seven and all placements of the two or three nonempty input gap separators visits 28,298 negative inputs (including order and colour-word multiplicities). Six distinct three-gap endpoint signatures have witnesses with no positive cut-only refinement; no two-gap signature has such a witness in that check. Only the 22,22,03 family with two singleton paths is handled uniformly here. In particular the finite test is not a classification at larger sizes.

## Archive mechanisms

- [Ordered-module cover skew, Session 188](https://github.com/eliottcassidy2000/math/blob/5a77edaa3313724b3adb273918612b1607d6cd62/05-knowledge/results/session188_structural_bridges_20261104/ordered_module_skew_audit/REVIEW.md): maximal marked runs let the output reveal all input pieces.
- [Forced shuffle, Session 214](https://github.com/eliottcassidy2000/math/blob/494715a710a782938567d65ae56db01548eb6258/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md): a physical cross arc can repair a failure of endpoint-only moves, but the inverse must be checked.
- [Palindromic Narayana law, THM-2453](https://github.com/eliottcassidy2000/math/blob/2d6d6de533058930de152794bca33c92ce012de7/01-canon/theorems/THM-2453-palindromic-narayana-law-for-the-rigid-stratum.md): distinguish an exact result inside a specified grammar from the classification outside it.
