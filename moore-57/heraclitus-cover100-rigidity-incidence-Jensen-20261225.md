# Degree-57 Moore trade: the change-cover rigidity bound is 100

25 Dec 2026. Immediate strengthening of the [98-site cover theorem](https://github.com/eliottcassidy2000/each-problem/commit/5056c3fee5eecf98403a0e2126beb6e15450b83e). Conditional on two actual Moore graphs. We use its private-bank and pair-seeded maximal-star reconstruction unchanged, but strengthen the low-center count.

Take 58≤c≤100 and δ=c−58. The preceding proof aligns every center with an outside private port, and then all remaining center-stars of outside degree ≥δ+4 from the named residual row Gram. The latter criterion is exact since a nonstar clique containing a residual pair has size≤δ+3. The remaining low centers have internal degree at least 112−c≥12.

Let R be their set of size r, and a_v the number of R-neighbors of each v∈C. By the common-neighbor property,
    Σ_v a_v ≥ 12r,
    Σ_v a_v(a_v−1) ≤ r(r−1).
The first quantity counts internal incidence of R; the second counts ordered pairs sharing a center, each at most once. Cauchy yields
    (Σ a_v)^2/c − Σ a_v ≤ r(r−1).
For r≥5 the left side increases with Σa_v≥12r≥c/2. Using c≤100 gives (144/100)r²−12r≤r(r−1), or (44/100)r≤11. Therefore r≤25 (trivial for r<5).

Repeat the private-bank identification relative to these ≤25 unaligned centers (after subtracting all aligned high stars). Any center with outside degree >24 has a private row relative to this small set by uniqueness of pairwise common neighbors. So every center still unaligned after aligning all residual singleton banks has internal degree ≥33. Four such centers would have combined degrees≥132, while the union of their internal-neighbor sets and at most six pair intersections give ≤c+6≤106. At most three columns remain.

On up to three residual columns, row sizes and pair-intersection data determine the entire incidence up to a single permutation. After removal of singleton banks, the only nonempty row types are size 2 or 3. On three labels a size-2 row is precisely the complement of one singleton; equal pairs would share two, distinct pairs one, so the Gram marks their missing label classes (in the actual girth-five board distinct equal size-2 rows cannot occur anyway). Size-3 rows contain all three labels. Thus all cross edges again align. The earlier proof's internal changed-edge inequality d_C(u)+d_C(v)≥57 still applies; two disjoint changed edges would demand 114 incidences on four centers, exceeding c+6≤106. No changes remain.

Therefore B is a relabeling supported on C whenever C is a change cover with c≤100. This proof does not assert the moved-support≤rank D bound or handle larger covers. At c=101 the simple low-degree incidence bound allows r as large as 48; a new restriction would be needed.

Archive parallels: [mass-50 residual integer cut rounding](https://github.com/eliottcassidy2000/math/commit/6ea4007e7aac72ffceae19a27cde5ba12d03c08a) is the two-moment analogue of the improved incidence budget; [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) emphasizes that the residual columns need exact reconstruction, and [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) distinguish complementary marks from a coordinate-free aggregate. These are inspirations only; the proof is entirely the Moore common-neighbor argument above.
