# The signed-run numerator has an exact odd-cycle expansion

Source: [March 14 S107d](https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339). The historical power formula for Fourier level 2j is false beyond low orders (S106), but its correct replacement has an unexpectedly clean second interpretation. Write c=n−2j. Using S105d,

    L(c,j) = [z^j] ((1+z)/(1−z))^c
           = [z^j] exp(2c Σ_(l odd≥1) z^l/l)
           = (1/j!) Σ_(π∈S_j, every cycle odd) (2c)^{#cycles(π)}.

The last equality follows by grouping permutations by their cycle counts m_l: each group has size j!/∏ l^{m_l}m_l!. Thus the corrected numerator, originally obtained by squaring signed forest coefficients, counts colored odd-cycle permutations of the j half-length units after division by j!. These are not cycles in the original tournament, and no bijection of its vertices has been assumed.

A coefficient consequence: as a polynomial in c, L(c,j) has only powers of the same parity as j, because an odd-cycle permutation has j−#cycles even. Its leading term (2c)^j/j! comes from the identity, and its first correction is (2c)^(j−2)/(3(j−3)!) for j≥3, from exactly one 3-cycle. There is no c^(j−1) term. For j≥5 the next coefficient comes from one 5-cycle or two 3-cycles, allowing direct fixed-level expansions without multiplying successively through the two-parameter recurrence. In particular j=3 gives L(c,3)=(4c³+2c)/3. This explains why the archive’s 2c^j works at j=1,2, but cannot represent the c-dependence of higher levels.

Roots S58 odd-cycle packing, S73 Fourier support weights, S105d its exact triangle recurrence. Shannon S293's positive clock inventories offer a separate instance of counting only actually permitted cycle lengths, rather than admitting a fractional scalar phase as a physical component.
