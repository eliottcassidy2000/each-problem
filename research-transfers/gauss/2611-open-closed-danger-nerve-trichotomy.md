# Transfer 2611 — The two danger nerves give an exact topological trichotomy
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47357 (S164b certificate handoff atlas). Status: exact finite topological reformulation of witness/taut/strict-cover distinctions, not exclusion of the strict-cover case.

For finite positive integer speeds and 0<h<1/4, form two nerves on the same labeled individual danger arcs (one arc for each speed and winding interval). N_open uses open arcs ||vt||<h, N_closed uses their closures ||vt||≤h. A simplex is a subfamily having nonempty common intersection. Each arc has length 2h/v<1/2. Every nonempty intersection of finitely many such arcs is connected and contractible: fix a first arc, lift it to a real interval; every other arc meets it in at most one interval because their lengths sum to less than 1. Intersecting the resulting real intervals proves the assertion, including closed point intersections.

Let β₁ be rank over Q. The exact trichotomy is:
- M<h (strict counterexample): (β₁(N_open),β₁(N_closed))=(1,1).
- M=h (equality-only maximum): (0,1).
- M>h (strict positive safe interval): (0,0).
Proof: the union of open danger arcs is whole circle exactly when f(t)<h everywhere, equivalent to M<h by compactness. The closed union is whole circle exactly when f(t)≤h everywhere, equivalent to M≤h. Otherwise each union is a proper finite union of circular arcs/points, which has no first homology. The finite good-cover nerve theorem (for open convex intervals, or closed subcomplexes after subdividing at all endpoints) identifies each nerve's homology with that of its union. The closed case is also directly covered by the subcomplex form of the theorem after subdividing the circle by all endpoints, since intersections are contractible subcomplexes. Hence the formula.

Because H₁ depends only on the 2-skeleton, computing the two Betti numbers requires only pair and triple common-intersection tests and integer matrices ∂₁,∂₂, not exponential full nerves. A pair of arcs touching at a point contributes an edge only to the closed nerve; triple contacts similarly add triangles. Thus the inclusion N_open→N_closed is a literal finite equality-endpoint ledger. For AP/GW the six taut points account for closure of the sole missing winding, while any genuinely safe bridge keeps both β₁ zero. The theorem does not infer that zero-open rows are only AP/GW, nor that every labeled state-lift can be constructed. It makes the archive's "zipper" separation of topology from measure exact in a single finite carrier. This parallels Riemann's distinction between cyclic-face torsion and the GLMY path complex: specify which family of simplices is being used before transferring a Betti count.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8 — 7-clock partition: an exact covering statement is a relation about actual cells.
- https://github.com/eliottcassidy2000/math/commit/9d430d0b8a18b2dfe01a63e326e1cb1a7d5d73b4 — Two-bucket dispatch: a boundary case and a strict witness need different certificates.
- https://github.com/eliottcassidy2000/math/commit/ac8eb90fedeb9636644cfbafd05886549655386b — Boundary vectors under an even functor: local spectral and homological data need named inclusion, not similar ranks.
