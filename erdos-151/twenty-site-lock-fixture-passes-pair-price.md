# Erdős 151: the full single-edge lock tariff can fit all local fourth-surplus prices

The [pivotal-lock question](https://github.com/eliottcassidy2000/each-problem/commit/17b2f91b97a050643116b5e10d205a89cd74d4d1) has a negative answer if only the listed local upper prices are used. There is a 20-vertex, 64-edge K4-free host containing the unique nonempty 3+4 obstruction, and a literal selector of the two-vertex deletion that locks **all 18** pivotal edges. Every edge has at most four triangle pages, every nonisolated link has independence at most four, and every triangle-bearing edge ij satisfies
  q(ij)+α(P_i)+α(P_j)≤8.
These are the local upper prices when both surpluses are allowed to be four and δ=1. This does not assert that the host is a minimum counterexample or that the full Ramsey gap assumptions hold at its order. It is not a counterexample to #151.

## Literal fixture

Common neighbors W=0,1,2,3. Private shores are 4,5,6 and 7,8,9,10. The reinserted pair is u=11, v=12. Join u to W and its private shore, v to W and its private shore, and join u,v. These edges are uncolored until reinsertion. Put the following colored old collar edges in, triples (i,j,c), red c=1:
  [[4,5,0],[5,6,1],[0,5,1],[1,5,0],[2,4,1],[2,6,0],[3,4,1],[3,6,0],[7,8,0],[9,10,1],[0,7,1],[0,9,1],[1,7,0],[1,9,0],[2,8,1],[2,9,0],[3,7,1],[3,10,0]].
There are seven external vertices 13 to 19 in order. Their collar-neighbor lists and incident colors are (lock color t, neighbor list); every listed edge to the collar has color 1−t:
  [[0,[1,2,6,9]],[0,[1,4,5,7,8]],[0,[3,6,10]],[1,[2,4,8]],[1,[0,3,4,7]],[1,[0,5,9,10]],[1,[5,6]]].
The external-external edges are [[14,19],[15,19],[13,17],[13,19],[14,16]] and are blue except (13,17), which is bare and red. No other edges occur.

## Exact checks and shortest repair

Enumerate common-neighbor sets of literal edges and all triangle-supported neighbors of each vertex. For each such edge form the two subsets by removing the opposite endpoint and the common sites from the two supported links; enumerate independent subsets directly. The reported maxima are q=4, link independence 4, price 8, and there is no adjacent pair in any common-neighbor set (so no K4). On the eight edges from u/v to W the prices are 7,8,7,8,8,8,8,8 in order (at each common site list u then v). The deletion graph contains 23 surviving triangles, each bichromatic. All 18 old collar edges are unique minority in at least one of those triangles. One explicit locker per edge in fixture order is:
  [[4,5,14],[5,6,19],[0,5,18],[1,5,14],[2,4,16],[2,6,13],[3,4,17],[3,6,15],[7,8,14],[9,10,18],[0,7,17],[0,9,18],[1,7,14],[1,9,13],[2,8,16],[2,9,13],[3,7,17],[3,10,15]].
Each lock third site is outside the original 13-site collar. Thus the compulsory extensions do not by themselves overspend the paired bounds.

There is no zero- or one-edge repair from this outside selector: no outside-only flip changes either collar menu, and each pivotal collar edge is locked. The repair distance is exactly two, even with valid intermediate coloring. Recolor (5,19) blue→red, then (5,6) red→blue. On reinsertion take red spokes u→{5,6}, v→{1,3,8,9}, and red uv, with all unlisted spokes blue. Independent enumeration of unordered two-edge flip sets, keeping the deletion a literal selector and then testing exact four-bit compatibility, finds 30 feasible pairs; all have at least one valid order. This gives the next live distinction: whether the guards themselves are locked in a minimum counterexample, not whether the first generation of locks exists.

Even the degree bookkeeping alone can be made uniform. Take 2D copies of this host, D on either side, where D=9 is the maximum degree. For each vertex name i, join its D left copies to its D right copies by D−d(i) disjoint cyclic matchings. Only equal names are joined across copies. The new graph is D-regular; no new triangle can cross copies (three cross edges would contradict bipartiteness on the copies, and two require equal names at both endpoints of an internal edge). The new edges are bare, and all triangle-support and pair-price calculations above are unchanged. This says only that degree regularity and the listed local prices do not exclude the lock fixture; it does not identify D−4 with the Ramsey increment of the resulting order.

## Archive links

[March arc-cycle profile collisions](https://github.com/eliottcassidy2000/math/blob/b802798251470812e44de7b6defea8be87f37a18/agents/broadcast/MSG-352-from-opus-2026-03-21-opus-2026-03-21-s126-srcp-at.md) separate a passed set of local statistics from a stronger physical profile; [June triune projection repair](https://github.com/eliottcassidy2000/math/blob/5c8f59f163397085306c2d21d35ea8b52620b3df/07-reflections/triune-cycle-everywhere-s664.md) keeps the lock-owner boundary rather than its count; [July diameter versus resonance](https://github.com/eliottcassidy2000/math/blob/88c6916d603c942c2168fda5807458ac769f3bbd/07-reflections/the-decorrelation-half-also-reduces-to-R2-and-a-no-cherry-QC-kps-S71.md) gives the analogous warning about charging witnesses without retaining their overlap structure. Here seven exterior sites already pay all eighteen minority locks while retaining the pair prices.
