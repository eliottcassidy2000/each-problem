# S6062 — entire unit-walk fibers, not just edge fibers

Source: [archive arc-fiber grammar](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_arc_fiber_grammar_20261122). Use its proved common-strong-core lemma for a single H→H+2 edge with H≥5 and the Busch strong-order floor in the linked solver. Here H counts directed Hamilton paths. No Chan–Pak closure is asserted.

## New theorem: immutable cores for whole walks

In the labelled cube of tournament orientations, retain only vertices H≥5 and edges on which H changes by ±2. Every component containing an edge lies in one immutable SCC partition: one nontrivial strong component C and singleton runs before and after it. Indeed for each retained edge, the archive proves its two orientations have the identical ordered SCC partition, all exterior components singleton. Along any walk induction gives the same *named* partition; no switch touches its exteriors. Conversely each strong-core walk may be padded on either side by arbitrary forward singletons. The result also holds after quotient by simultaneous relabelling: the exterior lengths and the strong order are invariants of a path component. Tournaments with multiple nontrivial SCCs are isolated. Thus the nonisolated unit graph at order n is a disjoint union of n-s+1 copies of the strong unit multigraph at each core order s≤n (discard isolated core vertices if discussing only nonisolated vertices). In particular graph connectivity, diameter, and cycle structure cannot improve by singleton padding.

Fix any finite height itinerary h0,...,ht (t≥1), all odd ≥5 and adjacent difference ±2. Let W(z) count strong-core isomorphism classes of simultaneous marked walks by core order. Then the full order series is W(z)/(1-z)^2, a polynomial numerator because s≤min_i B(hi). Marked walks are rigid: a simultaneous automorphism fixes each orientation and acts freely on ordered Hamilton paths of the adjacent pair, so its order divides gcd(hi,hi+1)=1. Thus at fixed strong order s, the numerator coefficient is the labelled count divided by s!, even for walks with repeated heights. This does not describe unmarked scalar trajectories.

## Exact false joins

For a strong middle isotype T of height h+2, let d_- and d_+ count actual arcs whose flip gives a strong tournament of height h and h+4. The number of ordered two-flip witnesses with middle T is d_- d_+/|Aut T|. This is a free action by the preceding gcd argument. The two independently computed edge sums are sum d_-/|Aut T| and sum d_+/|Aut T|; their product is not this sum of paired witnesses. In particular the middle color must be the **same isotype**.

The archive supplies complete unlabelled class lists through order seven (2,4,12,56,456 classes at orders 3–7). The Busch floor at order eight is 45. Filter to strong middle heights 7..47; for all 1,236 marked flips compute H via subset-last DP and strongness via forward and reverse reachability; count the automorphism group by enumerating degree-compatible permutations preserving arcs. The order-specific positive two-flip numerators are:

- order 5: h=9:6, h=11:6.
- order 6: h=15:4, h=27:2, h=29:6, h=41:2.
- order 7: h=27:2, h=41:2, h=45:2.

For h≤43 this covers ALL possible core orders, since the lower height already excludes order eight. Independent labelled enumeration through order six gives exactly the same strong counts (1,440 and 27,360 ordered labelled triples including reducible padding).

Three scalar itineraries have both edges separately attained yet no physical two-flip walk at ANY order: 13→15→17, 23→25→27, 31→33→35. In the first, incoming strong core order 5 and outgoing order 6 cannot agree (lower cap 5). In the second the corresponding orders are 6 and 7 (lower cap 6); in the third they are 6 and 7 with no listed joint. A fourth and stronger obstruction: **43→45→47** admits both edges at strong order seven (2 marked edges in each direction at that order), but zero joint walks even there, hence zero at every order by lower cap 7. This last failure cannot be diagnosed just by matching core order. The middle isotype is genuinely necessary.

Note: the upper height in 43→45→47 can have larger cores, but cannot share one with the 43 endpoint. The enumeration makes no claim about two-flip paths with intermediate nonunit jumps.

Reproduction pseudocode:
```
for n in 3..7:
 for T in archive classes[n]:
  if strong(T) and 7 <= H(T) <= 47:
   low = high = 0
   for unordered arc e:
    U = flip(T,e)
    low += strong(U) and H(U)==H(T)-2
    high += strong(U) and H(U)==H(T)+2
   triple[n,H(T)-2] += low*high / aut(T)
   edges[n,H(T)] += high / aut(T)
```
[Class lists](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/session212/cycle-levels) · [Busch floor implementation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_birth_atlas_metagraph_20261117/factor/solve.py).

## Connections

Three historical hooks: physical double-arc SCC stripping, primitive necklace inversion for optimal component words, and first-birth Hamming-separated fibers. The invariant core converts scalar itineraries to a finite typed path category, with composition only at the exact object. Shannon's current all-order SCC peel for plane seams likewise preserves a divisor that a scalar price loses; our order-7 example proves that an order register alone is also insufficient. This is a finite model of marked descent/gluing, not a universal absolute shtuka or Collatz proof.
