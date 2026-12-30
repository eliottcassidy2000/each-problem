# Transfer 1399 — the correct scheduling tournament object, coherence cells, and the halting barrier

Source [opus S344](https://github.com/eliottcassidy2000/math/commit/976adf50c88cbdd9b8d07468f80e900ec1c0445f), actual [program_tournament.py](https://github.com/eliottcassidy2000/math/blob/976adf50c88cbdd9b8d07468f80e900ec1c0445f/04-computation/program_tournament.py) and semantic_compression.py in the same commit. The source completes dependencies lexicographically and then counts adjacent-directed Hamilton paths, claiming scheduling freedom. The correction below is exact and connects program order to named tournament hypercubes, rather than an analogy equating two incompatible counts.

## The scheduling cube theorem

For a finite dependency DAG, let P be its reachability partial order (taking the transitive closure). Freeze each comparable pair's tournament arc from earlier to later. Leave the m incomparable pair orientations free, giving a labeled cube of 2^m tournament completions.

A linear extension of P gives a unique transitive tournament in this cube by orienting all arcs along that order. Conversely every transitive completion has a unique total order and it extends P. By the established odd-cycle packing formula (Grinberg–Stanley), H(T)=1 iff T is transitive: a directed triangle supplies a nonempty odd-cycle collection, hence H>=3, and absence of all directed triangles forces transitivity. Therefore exactly

#linear extensions e(P) = #{T in the completion cube : H(T)=1}.

If randomize the incomparable arcs uniformly, P(H(T)=1)=e(P)/2^m, so scheduling entropy log₂ e(P)=m+log₂ P(H=1). It is the logarithm of the multiplicity of a *minimum Hamilton level*, not the Hamilton count of any one completion.

In particular a two-element antichain has e(P)=2 but either tournament completion has H=1. A completion may also include invalid Hamilton paths: with only a<c required, orient a→c→b→a. Its Hamilton path c,b,a violates a<c; global all-pair precedence is not checked by the adjacent-path predicate. The source's lexicographic rule additionally freezes incomparable pairs and can ignore transitive dependencies not explicitly stored.

Counting H=1 assignments in such a partially frozen cube is #P-complete under polynomial-time counting reductions, by the exact identity and the classical [Brightwell–Winkler theorem](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/BrightwellGraham/brightwelllinext.pdf). Membership in #P follows by guessing a completion and checking directed triangles in polynomial time. This is a scheduling reduction to a tournament-level-set count, not a reduction to evaluating H(T) on a single tournament or a proof separating the polynomial hierarchy.

Exact small replay: for every naturally ordered DAG edge subset through n=5 (1,098 source DAGs, repeated transitive closures allowed), enumeration of all completions respecting the specified edges counted 59,808 candidates. The number of transitive completions matched the direct permutation count of linear extensions in every case. Restricting the full reachability closure only removes nontransitive completions and leaves the same count.

## The *named* H=1 graph is an isometric cube subgraph with square/hexagon coherence

In the completion cube connect two minimal-level tournaments differing in one arc. Their linear extensions differ exactly by swapping an adjacent incomparable pair: a single reversed pair in total orders must be adjacent, and conversely adjacent incomparable swaps preserve P. For any two extensions, repeatedly bubble the first mismatched target element left through the earlier elements it must cross. Every crossed element is incomparable (their relative order differs in two valid extensions), so these are valid swaps, each correcting one inversion. Hence the graph distance equals the Hamming difference of the two named arc charts, i.e. Kendall inversion distance. This is an isometric subgraph of the cube; it is not the unlabeled metagraph, which collapses all these transitive tournaments to one class.

Fix a target extension and direct every edge to decrease inversion distance to it. The directed graph terminates at the target. Every local fork of two decreasing swaps either:
- swaps two disjoint adjacent pairs, and commutes in a square; or
- swaps overlapping adjacent pairs among three consecutive vertices a,b,c. Both pairs are inverted relative to the target, so target puts c<b<a. All three are mutually incomparable and the two three-swap braid routes meet in a hexagon.

Induction on remaining inversions now makes every directed descent to the target equivalent by these named square/hexagon replacements. For arbitrary loops, let g(x) be a chosen descent from x to the target. Every oriented edge x→y is equivalent, relative endpoints, to g(x) followed by reverse g(y), by that descent comparison (and analogously for reversed edges). Replacing edges in a loop telescopes. Thus filling these commuting squares and braid hexagons makes the named H=1 graph simply connected. This is literal scheduling coherence; a Mac Lane associator pentagon concerns another operation, not swaps of two independent statements.

Minimum parallel rounds with unit-duration tasks and unlimited processors equal the poset height: every chain forces that many rounds, and assigning each node its longest predecessor-chain height realizes it. This equals the chromatic number of the **undirected comparability graph** (color classes antichains), not the dichromatic number of a tournament completion (a transitive tournament needs just one transitive color class).

## Semantic compression is not universal canonicalization

The actual canonicalize_function only renames ast.Name nodes, not ast.arg binders. For the displayed add_squares(x,y) its normalized body reads v1,v3 while formal arguments stay x,y; absent globals v1,v3, execution fails. The source output shows this mismatch. Even correcting alpha-binding, algebraically sorting Add operands is not valid Python semantics on all types (string concatenation is noncommutative); replacing 0*f() by 0 may remove effects/errors. Such rewrites require typed pure total semantics or proof of the preconditions. AST syntax/whitespace/comments and output behavior are also different compression targets.

In fact no effective canonicalizer for extensional equivalence of all *total* computable N→{0,1} programs can exist, even when it is promised total inputs. Given machine M, construct the total program f_M(t)=1 iff M halts within t steps on empty input, else 0. It is equal to the constant zero total program exactly when M never halts. If a canonicalizer always terminates on total programs, preserves their function and gives equal canonical strings iff their functions agree, comparison would decide halting. This is an explicit halting reduction using bounded simulation, not a claim about finite lookup-table equivalence (that is decidable by running all finitely many inputs when totality is promised).

Finally 'code always smaller than the table' is false as a universal claim. For functions [0,n-1]→{0,...,255}, there are 256^n functions. A fixed deterministic interpreter assigning at most one function to each byte-string has fewer than 256^n strings of length strictly below n. Hence some functions have no description shorter than their n-byte raw table. This counting bound is independent of the source's five structured examples. It keeps information-theoretic impossibility distinct from computational undecidability of uniform semantic normalization.

## Archive bridges

- [Context Rice codec](https://github.com/eliottcassidy2000/math/commit/adb34bfb74a8d670afd1c4d660ab7beb0a5bfcbe): structured data can indeed compress, but empirical examples do not imply an all-table theorem; also the source's byte-minimum Huffman rationale is not valid.
- [Observer-source gate audit](https://github.com/eliottcassidy2000/math/commit/ec31a6642befa36c7f1458abe49d578e70e27292): the named endpoint/chart is essential; the unmarked tournament quotient loses the entire set of distinct valid schedules.
- [Cycle-spectrum bounded-arity hierarchy](https://github.com/eliottcassidy2000/math/commit/48146c8a2dfcbcc447d5b5979b62927cf445eb6a): a particular cycle count and the full feasible-value family are different observables. Our H=1 level-set count is a literal example of why maximizing H is not the scheduling metric.

Atlas [coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) calls for distinct-prime hexagons and repeated-prime squares versus associator pentagons; the local braid law here arises from three incomparable tasks, with no arithmetic prime claim. Euclid's [two named path-chart budget](https://github.com/eliottcassidy2000/each-problem/commit/bac1cf5faf809c348556b70f95f88c1f808f7f3b) likewise depends on retaining names. This is a rigorous correction and complexity/coherence bridge, not a resolution of the finite-group automorphism-tower halting encoding.
