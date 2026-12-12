# Fixed extra precision is an odd-cycle test

The [combined plane and cut parity register](https://github.com/eliottcassidy2000/math/blob/5e82507322d3cc74d64f70e03ab50f139e1f3b14/research/erdos600_petersen_cut_plane_dual_binary_readout.md) leaves exactly two candidate binary histograms, x and its complement. One extra adaptive high bit suffices. If the high-bit queries must be fixed in advance, the exact criterion is different:

> A fixed list of chart-pair totals read modulo four distinguishes every pair of complementary binary histograms if and only if its edges on the six marks contain an odd cycle.

Indeed each chart-pair cut sees six split coordinates, so its two possible totals are y and 6−y. These differ modulo four exactly when y is even. The parity vector of all chart-pair totals is a cut vector of K6: each individual balanced-split row is a cut, so a sum modulo two is another cut. Moreover every binary cut vector occurs by the [rank-five cut-register proof](./petersen-charts-k33-overlap-register.md). Thus a fixed high-bit bank fails exactly when all its edges can appear as ones in a cut vector, namely when its query graph is bipartite. When it fails, the two complementary histograms also agree on all low plane and cut reads, so no decoder can avoid this obstruction. When it succeeds, a non-crossing edge of the odd cycle identifies the correct candidate.

The exact nonadaptive budget is therefore three high bits, versus one adaptive bit. Among the 455 three-element banks of chart pairs, exactly 20 work: they are the triangles on the six marks. An odd cycle of length five works too if selected independently of shorter cycles. The obstruction is not vertex count or degree: it is whether the probe edges themselves admit a consistent two-coloring.

This is a local recoverability theorem for the trap histogram, not a proof that a physical ternary or binary voltage trap exists.

## One fixed aggregate bit suffices if the reads can be added before reporting

For a fixed triangle of marks, sum the three cut totals before reading modulo four. Every split contributes either zero or two to this sum, so its low bit is fixed at zero. Under complement the sum changes from Y to 18−Y, hence changes by 2 modulo four. Thus one fixed aggregate high bit suffices, even though three individual fixed high-bit probes are required. In fact this aggregate is simply the parity of the number of selected splits that separate the triangle of marks nontrivially.

More generally, for integral coefficients a on the fifteen pairs, the complement reverses a weighted total Y to 6Σa−Y. Its high bit flips for every binary histogram exactly when the odd-weight pairs have odd cardinality and form an Eulerian graph. Necessity follows by first setting the histogram to zero (so Σa must be odd), then activating a single split at a time (so the odd-weight graph must pair to zero against every balanced cut, hence against the whole cut space). Sufficiency follows from the same cut-space orthogonality: Y is always even, and the complemented value always differs by 2 modulo four. A triangle is the smallest such aggregate, and an even cycle contributes no complement information.
