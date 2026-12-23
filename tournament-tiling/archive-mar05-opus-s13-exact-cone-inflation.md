# March 5 opus S13: the exact polynomial at a transitive cone

[Historical cone theorem](https://github.com/eliottcassidy2000/math/blob/8d692e1ecebea8fc0e87d40cc35e0c9f36f2e278/00-navigation/INVESTIGATION-BACKLOG.md) says that a universal source or sink leaves the Hamilton-path count unchanged. The full optional-slot behavior gives the correct inverse on this chart, including what no Hamilton-only read can hope to recover.

Let H_T(z) count covers by z ordered optional directed path slots for positive integer z; equip each cover with a label for its slots, allowing empty slots. Adjoin a transitive block of order a as an ordinal sum at either end. A path in a slot goes through the earlier block before the later, so every cover amounts to one independent cover per factor with the same slot labels. The transitive block has z^a covers, as each vertex is assigned any slot and the order within every slot is forced. Therefore

    H_new(z)= z^a H_T(z).

In particular z=1 loses the padding, and any fixed z≥2 retains a predictable scaling. The multiplicative formula is exact at every integer z and hence an identity of polynomials (e.g. the count expanded by the number of nonempty slots is a finite sum of binomial polynomials).

For a fixed out-neighbor prefix relative to a transitive spine, a partial cone can give an entirely different full polynomial while retaining H. The simplest positive gap example is a near-transitive block on r+2 vertices (reverse only extreme edge). Cycles must use the reversed edge; on an intermediate subset of size s they occur once if s is odd for the odd-cycle expansion. The Hamilton count is 1+2^r, independent of exterior ordinal padding. At optional slot number z the intact forward baseline contributes z^(r+2); each odd cycle of size s+2 contributes 2z^(r+1−s) with binom(r,s) choices. Hence

    H_block(z) = z^(r+2) + z[(z+1)^r−(z−1)^r].

This follows from the known odd-cycle slot expansion. For z≥2 the two normalized terms are strictly positive. At z=1 it agrees with the historical single-flip formula, while z=2 separates the background from the three-power response. For an ordinal join of named such blocks and padding, the full polynomial is the product of these factors. This gives a composition-aware read, not an assertion that distinct unnamed products must have distinct Hamilton counts. It directly reuses the S328 seam distinction and the S333 known support-count product.
