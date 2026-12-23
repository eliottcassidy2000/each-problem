# March 5 opus S3: sharp onset of the mixed triangle–pentagon correction

[Historical correction](https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469) identifies the missing disjoint 3–5 term at order eight. The onset can be isolated without looking at the other coefficients, using length marks in the previous arc-variation formula.

Give every directed odd cycle of length ℓ activity z_ℓ. Consider the ordinal sum of a directed triangle A and a strong tournament B on five vertices that contains a directed Hamilton cycle. Flip any edge of A, turning it into a transitive triple. All cycles stay in their ordinal blocks, so the change in the full partition polynomial is exactly

    −z₃ (1+C₃(B)z₃+C₅(B)z₅).

Thus the first possible mixed z₃z₅ term occurs at eight vertices, with nonzero coefficient −C₅(B). It cannot occur below eight because the two cycles must be disjoint. The change is not an inaccuracy in counting gained or lost cycles: every pentagon in this example is unchanged, yet each loses its companion triangle. At activity two this specific missing term costs 4 C₅(B).

More generally for any multiset of odd lengths ℓ₁,…,ℓ_r, each at least three, take an ordinal sum of near-transitive strongly connected blocks of those orders: all forward edges except the extreme edge reversed. Every block has a Hamilton cycle. Flip the extreme edge of the first block; only that block changes, and its entire cycle contribution disappears. In the ordinary length-marked polynomial this yields a nonzero coefficient for ∏ z_(ℓ_i), since all lost packs have the same negative sign and at least one uses the full cycle from each block. The total order Σℓ_i is minimal by disjointness. The statement classifies possible first orders of mixed-length terms, not which profile a single strong host can realize.

This is the length-specific counterpart of S5's named flip support and opus S2's exact packing-law distance: an unchanged component can amplify a real local difference multiplicatively, while the scalar single-cycle ledger cannot see that coupling.
