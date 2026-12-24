# Blocked seam response: exact adjacent-port swap in the interlacement chart

Follow-up to [Shannon's BEST closure count](https://github.com/eliottcassidy2000/each-problem/commit/d0f63a48baa8d028568a06dc9d4d10262463d1a9). The historical [S331 equal square identity/opposite tour geometry](https://github.com/eliottcassidy2000/math/blob/2b15bd75415ffa860793dc461077ac4be2a08f8b/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/SQUARE_SWITCH_SURFACES.md) has already been independently pointed out by a peer. A different exact general response follows from the [archived directed interlacement identity](https://github.com/eliottcassidy2000/math/blob/2b15bd75415ffa860793dc461077ac4be2a08f8b/05-knowledge/results/slack_seminar_interlaced_exchange_complete_prime_certificate_20261210.md).

Fix one cyclic Euler word of named path arcs in a balanced quotient with every block of degree two. Each block occurs exactly twice, and has two local successor bijections (anchor or swap). The graph G on block chords has edge if their occurrences interlace. Let F(G)=# of subsets S with nonsingular alternating adjacency A[S] over F2, empty counted. Cohn-Lempel gives F(G)=the number of one-cycle closures. The actual local degree budget is two at every block, regardless of G.

Transpose two adjacent distinct block occurrences u,v along the cyclic word. This preserves all occurrence counts, hence all local budgets, and toggles exactly edge uv of G (no third chord interlacement changes). This describes a small port rearrangement in the cyclic-word quotient; physical new arcs are realizable by the private-interior construction in Shannon's theorem, not asserted legal in every pre-existing square-sum graph.

**Exact response:** let H=G−{u,v}, let G' toggle uv. Then
F(G')−F(G)=sum_(S⊆H, det A[S]=1) (1−2 det A[S∪{u,v}]),
where determinants on the right are evaluated as ordinary bits.
In particular |F(G')−F(G)|<=F(H).
Proof: determinants of alternating binary matrices are perfect-matching parities, so toggling uv changes determinant of A[S∪{u,v}] iff the matchings using uv are odd, equivalently det A[S]=1. No other subsets change.

When u,v have identical external adjacency (twins as chords, not necessarily physical tournament vertices), this is sharp: F(G')−F(G)=+F(H) if uv absent, −F(H) if present. For nonsingular A[S], the Schur complement on u,v has off-diagonal entry A_uv+b^T A[S]^-1 b=A_uv, since inverse of nonsingular alternating matrix is alternating and both external rows equal b. Thus each term has identical sign. For arbitrary unequal outside neighborhoods the sum is a more informative signed response than local degree count.

Example: word u u v v is noninterlaced, F=1; swap adjacent middle occurrences to u v u v, F=2. Both have two named blocks each with two starts/ends and the same local two-choice products; all individual swaps split the cyclic anchor in both. Append any disjoint independent physical block-bank H by concatenating words; gap doubles in proportion to F(H). This strengthens the historical two-switch analogy without relying on a change of diagonal twists.

Exact replay on every labelled simple interlacement candidate graph n=2..5 (not all such graphs need be realized by circle words), 1,098 boards, 10,650 edge-toggle tests, 1,390 sharp twin cases. All determinants and response sums checked independently. It applies to circle graphs when the particular adjacent transposition is realized; it is not a general formula for all tournament Hamilton cycles.