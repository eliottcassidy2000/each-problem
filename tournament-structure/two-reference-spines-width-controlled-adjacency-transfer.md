# Two reference spines have a width-controlled exact mask transfer

Given two labeled reference orders and named observed adjacencies, count permutations satisfying required arcs F and forbidden arcs D. An arc is a *directed consecutive pair* in the permutation, not just an order relation. For the extension of the [one-spine exact-mask problem](https://github.com/eliottcassidy2000/each-problem/commit/f63ca9d2304570ee2b2cb55318ed160e51179b52), put every prescribed forward arc in F; put every other observed forward arc and all incompatible backward arcs in D. Form sets of physical ordered pairs: a pair marked by both spines is one constraint, not two independent events. If F∩D≠∅ the answer is zero.

Let w be pathwidth of the undirected support of F∪D, with a width-w path decomposition supplied. The exact answer can be evaluated in 2^{O(w log(w+2))} poly(n) integer operations. With two spines there are O(n) contact edges (even including both directions). The same algorithm works for an arbitrary directed contact bank and has runtime polynomial also in its size.

## Signed polynomial and factorial transform

For H⊆D let P=F∪H. A permutation can contain all arcs of P exactly when indegree and outdegree in P are at most one and P contains no directed cycle. Such P is a vertex-disjoint union of oriented paths and singletons. Contract the paths: the number of permutations extending P is (n−|P|)!. Hence the answer is
```
Σ_k c_k (n−k)!,
c_k=[z^k] Σ_(H⊆D: F∪H is a directed linear forest) (−1)^|H| z^|F∪H|.
```
Taking two differently ordered spines can generate a directed cycle involving both, even though each spine is acyclic. Reject it before weighting: merely testing port degrees is not enough. If the same unordered pair can be selected in both directions, its two-cycle is rejected by the same rule.

## Frontier transfer

Use introduce-vertex, introduce-arc and forget-vertex events on the supplied decomposition. Keep two occupied-degree flags for every boundary vertex. For each current oriented path, keep the pairing of its two endpoints when both are live; if one has been forgotten, keep only the other endpoint with a missing-mate mark. Saturated internal vertices never receive another arc, so their names are immaterial to connectivity. An unprocessed isolated vertex uses itself as both endpoints. For each state store a signed polynomial in z.

When inserting i→j, require i's out-port and j's in-port free. Thus i is the end of its current path, j the start of its path. If the endpoint register pairs j to i, the insertion closes a cycle and is rejected. Otherwise concatenate the two paths, merging their outside endpoints, and set the newly occupied flags. For a forced contact only this branch is legal (weight z). For an optional D contact use an absent branch with weight 1 and a present branch with weight −z. Forgetting a vertex cannot change any later feasibility: by the decomposition property no future contact touches it. A component with both endpoints gone has no future joins. Merge equivalent boundary states by adding their polynomials.

At most w+1 live vertices have at most 4^(w+1) degree possibilities. The matched live endpoints and missing mates have at most (w+3)^{2(w+1)} encodings. Each polynomial has degree≤n−1, giving the stated arithmetic bound. For any vertex ordering, scheduling an arc when its later endpoint arrives gives a decomposition controlled by that ordering's vertex separation; in particular if the two spine orders differ by displacement ≤b at every position, use the first spine order and width at most 2b+1, since each second-spine neighboring pair spans at most 2b+1 in the first order.

Exact factorial-transform replay: fix the first spine as the identity; sweep every second spine for n=2,…,5. Compare all physical masks at n≤4 and 50 deterministic mask probes per second spine at n=5 (including duplicates when the bank is small) against explicit permutation histograms. All 27,416 comparisons passed, including 665 positive counts. This replay checks the signed formula, not a separate implementation of the frontier DP.

This is a finite exact-mask count and a supplied-width algorithm. It does not assert that arbitrary pairs of spines have bounded width, or resolve Chan–Pak.
