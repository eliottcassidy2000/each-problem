# The endpoint-weighted deck and its scalar normalization

[Source](https://github.com/eliottcassidy2000/math/commit/f3102b5d0d3cba78dc82025f147af86fbac3bc1), THM-4863 with MISTAKE-704. The endpoint-weighted converse-merged face rows were verified injective at orders 4–10; even-order injectivity of the unweighted deck is a finite observation, not an all-order theorem. Keep automorphism normalization separate from the raw labelled endpoint counts.

For a tournament T with at least two vertices, let h_s(v) and h_e(v) count Hamilton paths starting or ending at v. Each path makes exactly one contribution to each endpoint sum, so total raw face mass is 2H(T). If all deletions giving the same converse-merged class are grouped and their raw masses added, nothing changes in that formula. An earlier aggregation that retains only the unweighted multiplicity necessarily loses this direct normalization. The dual statistic h_s−h_e has zero total, so it must retain some named class or vertex to be informative. This gives two inexpensive arithmetic checks on any weighted deck export: raw sum 2H and signed sum zero before normalizing. They are validation, not reconstruction.

**Next test:** compare the signed class sums inside a verified odd-order unweighted collision, keeping converse orientation consistent before deciding whether one additional coordinate separates that family.
