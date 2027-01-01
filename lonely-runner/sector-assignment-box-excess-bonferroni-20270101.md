# S87c: sector-assignment boxes, exact excess corrections

Source: [S87c coordination checkpoint](https://github.com/eliottcassidy2000/math/commit/80df8573da8497b38941dae0108a73b08bc4da35), actual [LRCCoverBoxes.lean](https://github.com/eliottcassidy2000/math/blob/80df8573da8497b38941dae0108a73b08bc4da35/04-computation/lean/TournamentH7/TournamentH7/LRCCoverBoxes.lean) and LRCDenseCovers.lean read. The actual file proves the assignment union bound, not the three Vitali/cap theorems named in the coordination prose. This is a mathematical extension, not Lean replay.

Let c_j(x) be the number of distinct speeds in the source sector j=1,...,6. For any finite speed bank E, exactly product c_j assignments are active. An assignment chooses one witness per sector; sectors are disjoint so no witness is repeated. Let M_h(x) count selections of a nonempty subset of witnesses in each sector with total cardinality 6+h. If a sector is empty all M_h vanish. Otherwise

P_x(u) = product_j (1+u+...+u^(c_j-1)),
sum_h M_h t^h = P_x(1+t).

Indeed each factor ((1+t)^c_j-1)/t counts nonempty subsets by excess. Thus the full cover indicator equals P_x(0); and for d>=0 the signed truncation S_d=sum_{h=0}^d (-1)^h M_h satisfies exactly

S_d - 1_cover = (-1)^d sum_{k>d} [u^k]P_x(u) binom(k-1,d),

taking P_x=0 when any sector is empty. This follows by applying sum_{h=0}^d (-1)^h binom(k,h)=(-1)^d binom(k-1,d) for k>0 (zero for d>=k). Consequently even truncations are upper bounds and odd truncations are lower bounds, before integration. Multiply by any nonnegative measurable gate, e.g. the source small-part safe indicator, and integrate to get the same inequalities. The exact correction stops at the maximal *physical excess* sum_j c_j - 6, at most |E|-7 for an anchored bank. This uses grouped witness subsets rather than inclusion-exclusion among all E^6 assignment boxes. M_1= product c_j times sum_j (c_j-1)/2, for instance. The signed upper bound at d=2 may still be loose: this is not the remaining uniform p0 margin.

## Exact replay

For all 386 anchored subsets of each of [0,10] and [-5,5] of size at least 7, use D=7 lcm(|e|:e nonzero) over the whole ambient bank (17640 and 420 respectively). Walls are integer multiples D/(7|e|); on each consecutive wall interval use the midpoint and integer residue e(a+b) modulo 2D. Sector index is floor(7 residue/(2D)). Multiply each integer coefficient by the interval length b-a; dividing by D gives exact integral. Signed banks are correctly handled by nonnegative residue. Compute P by convoluting each all-ones vector of length c_j. For each d=0,...,4 compare the truncated sum with the displayed remainder formula on every cover cell. 89,719 cells in total; 6,365 cover cells, 31,825 exact comparisons. The lower d=1 is exact for 330/386 nonnegative and 335/386 signed banks; upper d=2 exact for 375/386 in each bank. Full nonnegative AP: cover numerator 10257 of 17640; M_0...M_4=(80675,125850,70667,16526,1291); successive signed bounds (80675,-45175,25492,8966,10257). Signed full interval: 192/420; M=(1432,2108,1040,172,0); S=(1432,-676,364,192,192). Raw union upper bounds can exceed one. Thus the finite correction has exact signs but early terms need not be numerically useful. 

Connections: [live moment dual polynomials](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) give other adaptive cutoffs; [signed surjection hierarchy](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) keeps literal labels; [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) likewise correct overlapping witness banks; [overlap support weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) distinguishes a physical support from the number of names.
