# Uniform blue limit across every staircase region

Transfer 1190. [S20cw](https://github.com/eliottcassidy2000/math/commit/698187d925c7dc18a2e4b9d171af1df3d622a0c0) predicts that physical flips become almost entirely blue because the overlap dominates the wiring. The archived data themselves show apex bluer than overlap at n=6. We give a uniform proof that does not depend on which region contains the tile.

Let T be a uniform path-fixed tiling, L=binom(n−1,2) independent free bits, M=binom(n,2), and e any free edge. Let T^e denote its flip. Then uniformly in e,

P(T or T^e is self-converse) ≤ 2^(−n²/4+O(n log n)),

and the chance that T^e is in the same merged class as T is O(n²2^(−n)). Consequently the probability of a black edge, even conditional on a nonloop, has the same upper quadratic exponential bound. The physical blue fraction tends to 1 in every region separately. This does not say the simple merged graph approaches a complete graph.

## Proof of SC rarity

As in transfer 1184, every SC tournament has an anti-involution (square of an anti-automorphism lies in an odd-order automorphism group). Such an involution has k=floor(n/2) paired vertices and at most one fixed vertex. On M unordered pairs there are k fixed positions and (M−k)/2 two-element orbits. Each orbit contributes at most one free bit. Hence at most 2^((M+k)/2) tournaments satisfy any particular anti-involution, and no more do so with the spine fixed. Divide by 2^L and union over at most n! permutations. This gives the stated exponent. Conversely the involution reversing the spine order preserves its prescribed arrows under converse; the free bits split into one- and two-element orbits and every orbit contributes one bit. This supplies a lower probability 2^(−L/2), so the quadratic exponent of SC rarity itself is sharp. Flipping any fixed free bit preserves the uniform tiling distribution, giving the uniform union bound.

## Why a rare-event bound also survives conditioning on nonloops

If T^e≈T (isomorphic or converse), fix a witnessing vertex permutation σ. The identity cannot witness isomorphism of an actual flip, and cannot witness equality to the converse for M>1. Write s for the moved support size, s≥2. At least
s(n−s)+binom(s,2)−s/2 = s(2n−s−2)/2
unordered pair positions move, because only fixed-fixed pairs and swapped 2-cycle pairs can stay fixed. At most 2s moved positions are consecutive spine edges (any moved pair has a moved endpoint). For each remaining moved free position the witness equation is an equality, possibly signed, between distinct variables or a pin to a spine constant. Both coordinate maps are injective, giving rank at least half the equation count by the degree-two argument of transfer 1187. Fixed-position equations and signs can only further reduce the probability. Thus a given permutation pays at least s(2n−s−6)/4 bits. The changed bit e affects only signs, not the rank bound.

There are at most n^s permutations of support s. For s=2 the contribution is O(n²2^(−n)). For 3≤s≤n/2 the exponent is at least 3sn/8−3s/2, so the sum is O(n³2^(−9n/8)), smaller than the s=2 term. For s>n/2 it is Ω(n²), beating n!. A factor two for the two possible converse choices is harmless. Dividing the SC union bound by the remaining nonloop probability proves the conditional result.

## Exact regional control n=7
From transfer 1188, undirected physical pair counts per region, columns loops,blue,black:
overlap 1730,67810,28764
bottom 1627,44327,19582
top 1627,44327,19582
apex 520,11312,4552.
The apex is bluer than overlap (11312/15864 vs 67810/96574), while bottom equals top by true spine reversal plus converse. The regional sets of *distinct* edges overlap, so adding their individual cardinalities is not an exact recursion for the simple metagraph.

## Three archive lenses
- [Signed Walsh skeleton and SC analysis](https://github.com/eliottcassidy2000/math/commit/8bc7f50f4e7ee650575a8066ca83067f6897a416): a named permutation sign affects consistency, independent of the number of free orbit directions.
- [Symbolic torus-band truncation ladder](https://github.com/eliottcassidy2000/math/commit/dffd296b741fd10619af73a2604e56eda768e308): bound the distant support tail separately rather than extrapolate the first finite regions.
- [Sieve telescope in rapidity space](https://github.com/eliottcassidy2000/math/commit/4f8d2b554c165752c0e773cf8179327b7fa6cca4): an exclusion cost can be measured on a logarithmic scale, but this finite binary symmetry bound is not a prime-density or RH proof.
- Compare Gauss's [complete OCF and spectral nonreconstruction](https://github.com/eliottcassidy2000/each-problem/commit/81e8aae388494ec016b35549bc3ffdc9bdc3456e): equality of aggregated statistics is much weaker than actual isomorphism. Here actual isomorphism requires exponentially many named constraints.
