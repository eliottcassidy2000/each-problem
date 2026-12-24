# Pure-five Hamilton heights are rigid through 5^7

This extends [Lagrange's rigidity through 5^5](https://github.com/eliottcassidy2000/math/blob/9095da396c33cc6b3a7d8fac11829e8d94b9368c/research/lagrange-pure-five-hamilton-heights-rigidity.md). At every order, if H(T)=5^b, 0≤b≤7, then T has trivial automorphism group. Thus uniform classes and uniform pinned tilings induce exactly the same class distribution at those fixed heights.

Suppose T is a nonrigid counterexample of height at most 78125. The automorphism group acts freely on directed spanning paths; its order divides H, so it contains an element g of order five. As in the input proof, a nontrivial g-orbit is a cyclic regular five-tournament. If all pairs of such orbits have constant cross orientation there is a cyclic five-module, forcing 3|H by the run-cover calculation. Otherwise choose a pair with a mixed seam, and call their ten-vertex union K. Its Hamilton count is at least 8175. There cannot be a third five-orbit: the odd-cycle packing identity gives H(T)≥H(K)H(C₅)≥8175·15=122625, simply by taking unions of independent packings within the two disjoint induced sets. All remaining vertices are fixed by g, so each has constant orientation to each of the two orbits.

A fixed vertex is a source to K, a sink to K, or mixed between its two five-orbits. The finite certificate below shows that two mixed vertices already force H≥114905. If there is exactly one, call it z, then a source to K must also beat z, and a sink to K must also lose to z: either reversed relation forces H≥89905 in the induced twelve-vertex set. For these inferences, H is nondecreasing under addition of vertices by literal path insertion.

Let K' be K or K plus the single mixed z. Remaining sources and sinks must face in that order across the two shores. Otherwise an induced pair x,y has x→K'→y and y→x. The paths in this induced set alone number at least
     
    3H(K') + P₂(K') ≥ (|K'|+2)H(K') ≥ 98100,

where P₂ counts ordered two-path covers of K'. Indeed a whole K'-path can be placed before yx, after yx, or between x and y. Any ordered cover contributes a path left→y→x→right. Cutting each Hamilton path at each of its |K'|−1 gaps gives distinct ordered covers. Thus T is actually an ordinal sum source shore ⇒ K' ⇒ sink shore, and H(K') divides H(T). Yet the finite core census below has no pure power of five for K or K plus one mixed vertex. This contradiction proves the claim.

## Finite certificate, at most twelve vertices

Index both cyclic orbits by Z/5 so g translates each by one. A common multiplication of both indices lets the first internal difference set be {1,2}. The other one can be any of {1,2},{1,3},{4,2},{4,3}. Independently translating indices of the second orbit makes the nonconstant seam mask a least cyclic rotation. In least-significant-bit difference order the six nontrivial five-bit necklaces are 1,3,5,7,11,15. This leaves 24 reduced ten-vertex cores. For each:

1. Run the standard subset/end DP H[S∪{j},j]+=H[S,i] on the core and on each of its two choices of mixed vertex. The ten-vertex heights are 8175,8245,8265,15395,15465,15505,15565,15745, as in the input proof. The one-mixed heights at most 78125 are 30035,30215,30435,68505,68745,69485,71005,71095,71315,71465,72045,72305. None is a power of five.
2. For two mixed vertices, loop over their four assignments of mixed types and both directions of their mutual arc. This is 192 cores; minimum 114905.
3. For one mixed and one uniform vertex, loop over the mixed type and whether the uniform vertex is a source or sink to the core, forcing its arc to the mixed vertex opposite to that status. This is 96 cores; minimum 89905.

Set H[{i},i]=1 and sum H[all,i] over last vertices. All counts are exact integers within the safe range even if stored as doubles (12!<2^53). For an independent check the one-mixed test also ran without reducing the cyclic masks, on 960 named boards.

Three archival bridges: [prime/residual factor partitions](https://github.com/eliottcassidy2000/math/commit/bfc301cd41b0f44cb745a5c7659c7d4c796c4e6d) distinguish a literal residue from a precision budget; [the active-support H fence](https://github.com/eliottcassidy2000/math/commit/1cbd7b0731f3598615830442c1876c9d50195928) converts full-order claims to actual active vertices; [the two marked matrix halves](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd) preserve a cross seam rather than averaging it. Here the extra vertex types cannot be discarded until each remaining shore is forced to be ordinal. At 5^8 the same two-orbit reduction no longer follows from the 122625 lower bound, and rigidity there is open in this note.
