# S71m: static matching privacy versus adaptive two-flip escape

Actual [S71m](https://github.com/eliottcassidy2000/math/commit/d4479d9691330c4482efb5084547480e2efcc706) read in full (both message copies). It observes H37 traps in six-site tournament flip graph, zero mutual information for single/disjoint arc reads, and a finite apparent entropy per arc. This note resolves the matching privacy for every order and gives an independent exact trap escape census.

## Every disjoint arc bank is perfectly private for H

Let T uniformly random labeled tournament, M any fixed matching of named unordered vertex pairs. Swapping the labels at an edge of M flips that orientation and fixes every other selected matched orientation; it preserves every isomorphism-invariant statistic (including H). These independent involutions act transitively on the 2^|M| possible orientation registers. Thus for any attainable value h, the conditional distribution of ALL chosen bits given H=h is uniformly distributed, exactly. More generally the register is independent of every isomorphism-invariant statistic jointly. This is stronger than pairwise MI zero, but applies to fixed disjoint marks, not adaptive edge selection.

The entropy of H per arc cannot have a nonzero asymptotic constant as the source speculates: 1≤H≤n!, so Shannon entropy ≤log₂(n!)=O(n log n), and division by binom(n,2) tends to zero. No detailed asymptotic distribution is needed.

## Exact H37 escape combinatorics

Enumerate all 2^15 masks at n=6, count H by subset endpoint DP. Global maximum45; exactly720 nonglobal weak local maxima, all H37. For every such mask:
- exactly 7 neutral single flips;
- exactly 2 unordered two-flip subsets reach H45;
- both orders of each of those subsets travel H37→H37→H45, giving exactly 4 neutral-first shortest escape words;
- the two subsets each consist of disjoint arcs, but use four distinct arc marks overall. The other three neutral first arcs cannot reach a global maximum in one additional flip.

A representative is mask144 under lexicographic pairs i<j, set bit meaning i→j. Its neutral indices are 2,3,6,8,9,10,11 (zero-based). The two escape subsets are {2,11}={(0,3),(2,5)} and {3,8}={(0,4),(1,5)}. Its full S6 orbit has 720 distinct masks; isomorphism invariance and the exact census show the trap fiber is a single rigid isomorphism type.

This is an interesting difference between static and adaptive marks: a fixed bank of two disjoint arc orientations carries zero information about H, yet an adaptively chosen pair of such flips can escape any H37 trap. Neither statement contradicts the other.

Exact replay: for each mask compute endpoint counts D({v},v)=1, D(S,v)=Σ_{u∈S−v,u→v}D(S−v,u). Then classify h<max with all 15 neighbors≤h and for every neutral first index i test all j≠i. Separately enumerate all unordered i<j for the two-flip global maxima, and enumerate all 720 relabelings of mask144. Independent JS computation returned histogram (H,neutral count,ordered neutral-first escapes,unordered neutral-first escapes,all unordered global exits): (37,7,4,2,2)→720. No extension to general local extremizers or general Chan–Pak is claimed.
