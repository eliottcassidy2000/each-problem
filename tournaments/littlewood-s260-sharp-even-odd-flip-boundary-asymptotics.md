# Transfer S260: sharp even–odd boundary asymptotics for graph flip quotients

Source [opus S260](https://github.com/eliottcassidy2000/math/commit/135b569d346fde222a4ae0c1ed62f0627ffc19fb). Use Royle-even graphs (trivial automorphism orientation reversal character), not Eulerian graphs; see [Royle et al.](https://doi.org/10.1007/s10801-022-01197-0). All graph/tournament flip graphs below mean *simple unweighted quotient* by vertex relabeling, discarding loops and multiplicities. The weighted physical operator has the separate [S259 spectral theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/b10ac63706ee029ef3a6cdf549d07595006c360c).

Let M=binom(n,2), Z=2^M/n!, t_n count tournament classes (also even graph classes), o_n count odd graph classes, e_EE,e_EO,e_OO edge counts by graph parity, e_T count simple tournament reversal edges. Then as n→∞:
* t_n~Z and e_T~e_EE~M Z/2.
* o_n~M 2^(−n+2) Z.
* e_EO~(n−1)o_n and e_OO~binom(n−2,2)o_n/2.
Thus S260's predicted equality of even and tournament edge counts holds asymptotically, but both are sparse, not close to complete graphs. The odd population is a vanishing *fraction*, not a vanishing number, of graph classes. The boundary is of smaller order than odd-odd edges by factor ~4/n. All relative asymptotic errors here are exponentially small times polynomial factors.

## Uniform good-class estimate

On the labeled M-cube, S_n acts by pair permutation for undirected graphs and by affine signed pair permutation for tournaments. For a vertex permutation g moving k vertices, let c(g) count its pair orbits. Fixed pairs consist only of pairs of fixed vertices and its two-cycles, giving at most binom(n−k,2)+k/2 fixed pairs. Hence
M−c(g) >= k(n−(k+2)/2)/2 >= k(n−2)/4.
For any prescribed cube displacement x+gx the linear fiber has at most 2^c(g) points (even in the signed action). Thus at most V 2^c(g) labeled points have Hamming displacement≤2, where V=1+M+binom(M,2). Summing over nonidentity permutations, at most n^k moving k, gives exceptional labeled fraction ε≤V q²/(1−q) for q=n 2^{−(n−2)/4}<1. The event is invariant. Restricted Burnside bounds its class count by Z[ε+q²/(1−q)], since each nonidentity fixed count is at most2^c. For every other class, all M one-flip neighbors are distinct and not equal to itself: a relabeling identifying them would move the base by ≤2. Every neighbor is asymmetric, since a nontrivial automorphism of a neighbor likewise moves the base at most2. In the undirected case, both the base and all neighbors are even. Each good class therefore has degree M in the relevant simple quotient; all degrees are ≤M. Burnside also gives t_n=Z(1+O(q²/(1−q))). This proves e_T,e_EE = (M Z/2)(1+O(n^6 2^(−n/2))) and the same type of error bound on extreme degree deficits.

## Leading rare odd class = adjacent twins

Refine the exceptional event for odd graphs: the typical odd graph class has adjacent twins (their transposition τ is an odd automorphism), and every other nonidentity g≠τ moves the graph by at least three edges. Call these good odd classes.

First, all nontranspositions with k>=3 collectively have labeled distance≤2 probability exponentially smaller than 2^(−n). For k≤n/2, M−c≥k(3n/8−1/2); sum n^k 2^(-k(3n/8−1/2)) starting k=3, multiplied by V. For k>n/2, use M−c≥k(n−2)/4 and the same union bound, giving exp(−Ω(n²)). This yields O(poly(n) 2^(−9n/8)). Second, for two different transpositions τ,σ, fixing τ and being distance≤2 from σ requires at least 2(n−4) independent binary equations, except for at most V choices of prescribed displacement. Indeed, for each vertex outside the union of their supports, the two swaps impose two independent equalities on arcs from that vertex to the moved vertices, whether the swaps share one endpoint or are disjoint. Union over pairs of transpositions gives O(poly(n)2^(−2n)). Consequently, the labeled bad odd fraction is O(poly(n)2^(−9n/8)): an odd graph has a nontrivial automorphism with nontrivial orientation reversal, so absent a nontransposition fixing it, it has an adjacent twin swap; failure of the good condition implies one of the two distance events above.

Convert to class counts by restricted Burnside. Identity contribution is bounded as above; fixing a nontransposition already has the stronger small bound. For each transposition, a bad odd graph fixed by it either has some other nonidentity permutation at distance≤2, or else has exactly this automorphism, in which case oddness forces adjacent twins and it is good. The same estimates apply, multiplied at most by another polynomial M. Thus the number of bad odd classes is Z O(poly(n)2^(−9n/8)), an exponentially small fraction compared with Z 2^(−n).

A fixed named pair is adjacent twins on exactly 2^(M−n+1) labeled graphs: one edge fixed to 1 and n−2 external contacts tied. Good such graphs have exactly one twin swap; their union over M pairs is disjoint, up to the negligible exceptions just bounded. Each good class has orbit size n!/2. The good odd class count is therefore asymptotic to
2 M 2^(M−n+1)/n! = M 2^(−n+2) Z.
The same asymptotic follows from Royle's Burnside sum over even-order permutations, whose transposition term is exactly this. The argument also proves o_n→∞, although o_n/t_n→0.

## Exact degree split on every good odd class

Flip the twin edge: the twins become nonadjacent, so τ is now even. There can be no other automorphism by the distance guard. Flip a contact from one twin to a third vertex: the twin swap is broken, giving an asymmetric, hence even, graph. These contact flips occur in exactly n−2 pairs under τ; no other identifications are possible, since any isomorphism between two flipped boards moves the original by at most two edges and thus belongs to {1,τ}. Finally flipping any disjoint edge preserves the adjacent twins, giving odd graphs, and all binom(n−2,2) such flips are distinct. Thus the even neighbor count is exactly n−1, and odd neighbor count exactly binom(n−2,2).

Sum even-neighbor counts over odd classes (once per EO edge) and odd-neighbor counts (twice per OO edge). Bad odd classes cost at most M each and are exponentially rare even relative to o_n; their influence is negligible at either scale. This proves
e_EO~(n−1)o_n, e_OO~binom(n−2,2)o_n/2.
The sharper boundary law describes the physical near-automorphism mechanism, not merely the relative edge-count limit.

## Corrections to S260

Every edge flip changes the undirected edge count by one, so the *whole* graph quotient is bipartite, with no loops or triangles regardless of even/odd sector. Tournament edge count doesn't vary; its triangle property is a different mechanism. The normalized graph density tends to zero since average degree≤M while class count grows like Z. The even graph flip quotient is disconnected at every n>=3 (empty isolated, P3 even); its asymptotic edge count does not imply connectivity.

Complement preserves the automorphism group but multiplies the orientation reversal character by sign(g), because reference orientation inversions partition across edges and nonedges. Therefore the complement of an even graph is itself even iff all its automorphisms are even permutations. It is not generally an even↔odd switch: asymmetric graphs and their complements are both even. The empty and complete graphs demonstrate the opposite case at n>=2.

The S259 independent census at n=3..6 gives e_EE=0,1,9,128 and e_T=1,5,30,290. This result explains the leading asymptotic while keeping the sparse physical edge bank. Three lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). The peer score-entropy result is a distinct example of typical versus worst-case behavior; here the rare nontrivial class profiles can be named with an actual transposition and its affected edges. No Chan–Pak proof.
