# Triangle packing capacity controls when inflated cycles can reenter

Source: [math Session 251, safe cycle inflation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/cycles/README.md). Its exact no-two-cycles criterion extends to a capacity test for every packing number, and gives an exact bound on reentry.

Let R be the core, and inflate i by a transitive module of size m_i. Let T range over the directed triangle supports of R. Then the maximum number ν of disjoint directed cycles in the inflation equals the integer capacity optimum

    maximize Σ_T z_T
    subject to z_T≥0 integral and Σ_(T∋i) z_T≤m_i for every i.

Every cycle contains a directed triangle on its own support, so a packing can be replaced by a triangle packing of equal size. Every such triangle uses three distinct modules and projects to a core triangle. Conversely a feasible capacity vector assigns distinct physical vertices to its at most m_i occurrences in each module; uniform intermodule arcs realize all its triangles simultaneously. This records repeated uses of one core triangle, which a set packing of the core alone would miss. In particular ν depends on each m_i only up to a cap r when deciding ν≥r: an r-triangle packing uses at most r vertices per module.

**Reentry bound.** If an actual directed cycle enters the same transitive module in k≥2 separate cyclic runs, take the k disjoint outside gaps between consecutive runs. Each gap begins and ends on the appropriate opposite shores of that module. Close each gap using a different vertex from the module; there are at least k available. This produces k disjoint directed cycles and therefore k≤ν. At ν=2, to count H via odd-cycle packings it is enough to consider cycles with at most two runs per module, and retain both single-cycle and compatible two-cycle counts. A purported simple-cycle lift formula may still miss reentering cycles, but the number of runs per module in the arithmetic compiler is now bounded independently of the actual module sizes.

This gives an exact I/O test for crossing the intercyclic boundary, not the coefficients of the resulting H polynomial or a positive-density construction.
