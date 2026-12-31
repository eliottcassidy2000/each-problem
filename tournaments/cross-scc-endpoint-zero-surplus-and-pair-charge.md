# Exact zero-surplus endpoint ports in the SCC reversal composer

The [marked seam polynomial](https://github.com/eliottcassidy2000/each-problem/commit/d315d7094c329c18c848de23f988daf51c7cbe0e) has middle-component zero surplus only for a singleton or directed triangle. Here is the endpoint classification, for an arbitrary nonempty tournament D.

For a named port a, let X_a count ordered two-covers (P,Q) with Q starting at a, allowing P empty. Then
```
X_a−H(D) ≥ Σ_(b in O(a)) End_b(D−a)
           + Σ_({b,c}⊆O(a)) H(D−{a,b,c}),
```
where O(a) is the out-neighbor set, End_b counts Hamilton paths ending at b, and H(empty)=1. Consequently **X_a=H(D)** if and only if (i) a is a sink, or (ii) a has exactly one out-neighbor b and b is not in the terminal SCC of D−a. The converse statement for Y_b, the port requiring the first path to end at b, uses a source or a unique in-neighbor outside the initial SCC.

For a nontrivial strong D the criterion simplifies: X_a=H(D) iff a has outdegree one and D−a is not strongly connected. In fact the unique out-neighbor must be in the initial SCC of D−a by reachability from a. The directed triangle is included. Thus in the all-interval gain-product estimate, equality requires these two rooted end conditions and singleton/triangle interiors; just knowing that the middle factors have no surplus is not enough.

## Proof of the pair term and sharp classification

A good join of (P,Q) concatenates to an original Hamilton path; split each such path immediately before a to recover the unique cover. A bad join has nonempty P ending at some b∈O(a). Taking Q=(a) gives exactly the first summand, with all such covers distinct.

For a pair of different out-neighbors b,c, take any Hamilton path W=w_1,…,w_k of D−{a,b,c}. There is a cut of W into prefix U and suffix V and an ordering of b,c such that U,b and c,V are both directed paths. Indeed, if the first entry is beaten by either port, put that port before the whole path and put the other port on the empty prefix. Otherwise w_1 beats both ports. Inductively, after a vertex that beats both ports, either one port beats the next entry (use that port to start the suffix and the other to end the prefix) or that next entry again beats both. If all vertices beat both, finish with the cut at the end. The empty W works directly. This is only a two-path statement; the b,c join itself has no constraint.

Now P=(U,b), Q=(a,c,V) are legal, with the backwards joining arc b←a. Use a deterministic choice of cut and ordering if needed. From the output recover the unordered pair from a's predecessor and successor, and recover W by removing a,b,c. Thus the second summand injects into the remaining bad joins; it never overlaps the singleton-Q part. In particular two or more out-neighbors always give positive surplus. With exactly one out-neighbor, a bad join must end P at b, so Q cannot contain any successor of a; only the singleton-Q term is possible. Hamilton paths of D−a end precisely in its last SCC (each member can end one by rotating a Hamilton cycle or using its singleton). The stated criterion follows.

## Exact small replay

Enumerated all labelled strong tournaments on n=3,4,5,6; computed H and every X_a by subset/end and subset/start dynamic programming. Board counts are 2,24,544,22320. The number of zero-surplus named ports is 6,24,280,5520 respectively; every one has outdegree one. The formula is by direct proof at all orders rather than relying on this census.

Historical parallels: [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) likewise recovers a named witness from a coefficient; [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) motivates cutting and reassembling at the first available seam; [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) is a contrasting cancellation where the directed word, rather than just its support, records the sign. This classifies one-port excess, not two-port zeroes or unrestricted Chan–Pak realization.
