# S220 transfer: sharp five-card reconstruction of the first merged metagraph sphere

Source: [Opus S220](https://github.com/eliottcassidy2000/math/commit/808ef7409cd5c830f3b168f77a5ef72886b4d5d6), and the [principal-line reflection](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/principal-line-of-symmetry.md). Here SC means self-converse, not strongly connected. The archived SC-degree formula and alternating first Hamilton value have exact proofs. The finite backbone and diameter observations are not all-order laws.

## One reversed arc and its hereditary deck

Write T(a,k,b) for the transitive order with one edge reversed across k interior vertices, with a vertices before its first endpoint and b after its last; n=a+k+b+2, k≥1. Every nontrivial one-flip neighbor is of this form. Its ordered strong-component list consists of a singletons, the strong component of size k+2, and b singletons. Indeed the ordinary chain from first to last and the return edge form a spanning directed cycle in that component. Hence the isomorphism class recovers (a,k,b), and merging converse identifies just (a,k,b)↔(b,k,a).

The entire radius-one sphere after merging has sum_{k=1}^{n-2}(floor((n-k-2)/2)+1)=floor((n-1)^2/4) vertices; its SC vertices are exactly a=b, giving floor((n-1)/2). Every directed cycle must use the return edge, and is otherwise increasing. Every nonempty choice of interior vertices gives exactly one such cycle; the count at length j+2 is binom(k,j). Every Hamilton path either follows the ordinary order or uses the return edge, with each interior vertex independently placed before the return or after it, in ascending order. Thus H=1+2^k, exactly. In particular the smallest SC H is 3 for odd n and 5 for even n (n≥4 for even); this proves the two S220 parity laws. Adjacent-edge reversals only relabel the transitive class.

For a surviving vertex subset, denote by u,v,w the retained numbers before, inside and after the endpoints. If both endpoints and v≥1 survive, its class is exactly T(u,v,w); otherwise it is transitive. Consequently the number of size-q cards of nontrivial unmerged type T(u,v,w) is

    1[u+v+w+2=q] binom(a,u) binom(k,v) binom(b,w).

In the merged deck add the swapped multiplicity if u≠w. The remaining coefficient of (1+z)^n is transitive; in particular all nontrivial counts sum to the coefficient of z^q in z²((1+z)^k−1)(1+z)^(a+b). The SC nontrivial counts instead come from

    z² ((1+z)^k−1) Σ_i binom(a,i)binom(b,i) z^(2i).

They retain exactly the balanced exterior survivors lost by the unmarked total. This proves a sharp reconstruction statement: for a known n, just the number k of cyclic triples and the number M of SC five-cards with H=3 determine the merged class. Indeed v=1 is forced by H=3, and SC forces u=w=1, so M=k ab. The sum a+b=n−k−2 and product ab=M/k recover the unordered side sizes. For n<5 the sum is at most one and no five-card needed. This holds also for the SC parent itself. Five is sharp as a uniform merged-deck threshold: every merged card of size at most four is independent of the exterior split at fixed k, since a cyclic card has at most one exterior vertex, and converse merges the two positions. Already T(0,1,2) and T(1,1,1) at n=5 have identical merged decks through size four but different SC status. They are respectively non-SC and SC.

The total H profile and ordinary odd-cycle packing profile of every q-card are independent of a,b. All cycles share the two endpoints, so the odd-cycle independence polynomial is 1+2^(v−1)x when v≥1, and 1 otherwise. The unique root, when present, is −2^(1−v); any retained cyclic card has that root no closer to zero than its parent's. Thus the elementary first-sphere star saturates a root comparison but cannot distinguish the exterior split; compare the [peer's much richer S17 interval transfer](https://github.com/eliottcassidy2000/each-problem/commit/c0745fb92c8d35b636ce8e0309128acca1f71f10), where a full polynomial can fail internal interlacing. Neither result proves general interlacing.

## Exact replay

For all 120 (a,k,b) boards with 3≤n≤10, enumerate every nonempty surviving mask (59,264 masks). Count Hamilton paths by subset/end-vertex dynamic programming (initialize all singleton states to one, append unused successor along an arc); count directed triangles by direct triple checks; compare to 1+2^v and v if both endpoints and v>0 survive, otherwise 1 and 0. For nontrivial masks accumulate the (u,v,w) histogram and verify all binomial products. Count k triangle cards and k ab balanced five-cards. This matched every check. The two n=5 example five-card counts are 0 and 1.

## Cross-archive lenses

- [Balanced clock arbitrary deletion](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/cauchy-balanced-clock-log-free-arbitrary-deletion.md): complement-closed survival has constraints beyond an unsigned row sum. Here exterior balance is an exact additional observable, not a probabilistic assumption.
- [Overlapping chart loads TV dual](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/absolute-shtuka-overlapping-chart-loads-tv-dual.md): hypergeometric columns retain the actual deletion law; the product above is its three-shore counterpart. This is only a finite marked-chart analogy to absolute shtuka.
- [One-apex binary carry ambiguity](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/erdos-one-apex-score-hamilton-palette-exact-converse-collision.md): separate literal converse from a numeric tie. In this sphere even complete unmarked H decks lose the split, while the single five-card count restores it.

Next: can a bounded merged deck reconstruct the distance-two sphere, where two return arcs may overlap? Neither the present result nor the original S220 finite spine is a classification at arbitrary distance.
