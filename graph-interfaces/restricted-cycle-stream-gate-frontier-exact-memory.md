# Exact cycle streaming on small named interfaces, and the one-return obstruction

The [unrestricted cycle-stream memory theorem](https://github.com/eliottcassidy2000/each-problem/commit/ce41f51f451877aa09f20a6cb694f8981f0250dd) identifies labeled reachability as the exact state. There are useful compact exact variants under a literal interface/order promise, but sparsity of *backward* arcs alone is not enough.

## 1. One backward arc does not repair arbitrary forward streams

Fix a known order A<B<z, with A and B each about half the vertices and z a spare. Let the prefix contain any subset of A->B arcs. Every prefix edge is forward in the known order. To query whether a_i->b_j is present, append b_j->z (also forward) and z->a_i (the single backward arc). The graph acquires a directed cycle iff that bit was present.

Consequently even a stream promised at most **one** backward arc over a known order has the same quadratic deterministic information lower bound in arbitrary arrival order. Fixing all named forward degree marginals leaves a fiber of size at least 2^(|A||B|)/[(|B|+1)^|A| (|A|+1)^|B|], still quadratic bits. The same index-query entropy argument from the unrestricted theorem gives randomized bounded-error Omega(n²). Sparse actual return support is not by itself a streaming order promise.

## 2. Topologically streamed forward part with a known small gate set

There is an exact positive result with the missing order hypothesis made explicit. Suppose forward arcs respect a known topological vertex order, and they arrive in nondecreasing order of their **tail vertices** (arbitrary order inside one tail). A separate type of return arc may arrive at any time, with both endpoints in a known set G of k named gates. Arbitrary forward arcs within this promise are allowed; no complete-module or transitive-closure assumption is needed.

For every vertex v store a k-bit mask M(v) of gates that have a forward-only path to v in the currently inserted forward subgraph, including the length-zero path at each gate. Initialize the gate's own bit at each gate. On a forward insertion u->v set
```
M(v) <- M(v) union M(u).
```
This is exact: because forward tails are nondecreasing and every forward edge goes to a later vertex, any newly made forward path ending at v can use the new edge as its last edge. No already inserted edge has tail v or beyond, so a newly reached bit at v never needs propagation along a past edge. The mask remains correct after every insertion, including partial rows. Return edges leave these forward masks unchanged.

Construct a compressed graph on G containing all proper forward reachability relations between gates and all currently inserted return arcs. Maintain its reachability and cyclic flag exactly. Every cycle in the full graph either would be forward-only (impossible) or contains returns. Compress the intervening forward-only portions between their named gates, omitting length-zero transitions; this gives a closed directed walk and hence a cycle in the compressed graph. Conversely expanding any compressed cycle gives a closed directed walk in the actual graph. Thus the compressed cycle flag is exact after every insertion, including interleavings of returns.

Storage is O(nk+k²+n log n) bits if the vertex order must be stored, or O(nk+k²) bits with the order supplied. Each forward arc needs one mask union, and possibly up to k insertions into the gate closure when its head is a gate. A gate closure update adds ancestor-by-descendant pairs; ordinary bitset computation suffices.

A slightly more general version only requires the *heads* of all returns to lie in a known k-set H, with at most r actual distinct return arcs and arbitrary tails. Store the same masks of H at every vertex. Build a directed graph indexed by the return arcs: put i->j iff the head of return i forward-reaches the tail of return j, including equality. A self-loop is a direct return cycle. The same compression/expansion proof gives exactness, using O(nk+r²+r log n) bits plus vertex order. This separates the small physical return bank from the interface needed to observe it.

## 3. General sparse-frontier streaming, no assumed topological direction

An alternative exact memory reduction works when the stream supplies reliable vertex-open/close declarations: after closing v no future arc can touch v. Assume at most w named live vertices at a time. Store the restriction of the full accumulated reachability relation to the live vertices, mediated by any already closed vertices. On opening a new vertex, add its row and column initialized empty. On edge insertion between live vertices update live closure by the usual ancestor-by-descendant product, or flag cycle if the reverse reachability is already present. On close, simply drop its row and column, **retaining** all relations among surviving live vertices. This is valid because all paths through the closed vertex are already represented in the retained transitive relation.

Induction proves exactness: a future new edge can only touch live vertices, and every earlier closed-vertex path between its endpoints was retained. If an earlier cycle exists, the cyclic flag is absorbing. Storage is O(w²+w log n) bits for a live relation and labels, plus the flag. This includes actual ordered-module streams with bounded live module width and all return-port vertices kept live. It does not allow discarding a vertex based on a guessed last occurrence; declarations or a known order/witness are necessary for the guarantee.

## Scope and bridge

These exact summaries preserve the joint named transfer between active interfaces, unlike independent degree scores. The [one-feedback-vertex shortest-path tariff](https://github.com/eliottcassidy2000/each-problem/commit/13f109da69ca677be6e559f95fd177dd29867963) similarly compresses cycles through a named interface, provided its graph hypothesis actually holds. The [marked planar ports](https://github.com/eliottcassidy2000/each-problem/commit/c7ca96ca96c75015537569bb7097e4b00c852fcf) retain the relevant boundary relation in a different geometry. The key here is that a compact exact streaming certificate exists only when the arrival order or live-boundary contract makes forgotten relations permanently unnecessary.

No inference about real transactions, safety, fraud, hardware throughput or unrestricted cycle-stream detection is made.
