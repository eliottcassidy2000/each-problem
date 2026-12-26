# Transfer 1575 — universal matching Walsh degree drop at every packing fugacity

Source: https://github.com/eliottcassidy2000/math/commit/34053d3a6ae56dc3159139c9bfd49c05a5c3cc5d (Oracle May 16 S2).
The archived proof of top Walsh vanishing wrongly asserts that flipping all block orientations independently preserves inter-block adjacency for a fixed block order. The conclusion nevertheless holds, and a much stronger theorem covers any fixed crossing tournament and every fugacity.

Let T_b be a tournament on 2k vertices with arbitrary fixed orientations off a perfect matching, and binary variables b_i governing the k matched arcs. Write P_b(z)=sum_j alpha_j(b)z^j for its odd-cycle packing polynomial. Each named pack indicator depends only on the bits of matched arcs actually used by its cycles (at most one orientation of each). Its Fourier support lies in those bits. If the pack uses s distinct matched arcs, then s disjoint vertex pairs occur inside its cycles, consuming 2s vertices. Every directed odd cycle contains an odd number of vertices NOT consumed by its used matched arcs, hence at least one such site. For a pack of j cycles there must be at least j sites outside the used matching endpoints, so 2s+j<=2k. Therefore the coefficient alpha_j has multilinear/Walsh degree at most
 k-ceil(j/2)  (j>=1).
In particular no nonempty pack can depend on all k matched variables. Constant alpha_0 is independent of all bits. Thus for k>=1,
 sum_{b in {0,1}^k} (-1)^|b| P_b(z) = 0
identically as a polynomial in z. The scalar identity at z=2 follows instantly from OCF, but it is NOT special to z=2. Every fugacity, including 6 and all oblong fugacities, has the same top cancellation, even for arbitrary fixed offmatching arcs. More generally the high-degree shell of every alpha_j vanishes above the stated degree bound. This is a physical even/odd packing budget, not a cancellation among block-order signs.

Independent literal full-polynomial replay of the archived interleaved staircase at k=2,3,4,5,6 (124 binary boards total) gave coefficientwise zero for every top contrast. Each directed odd cycle was anchored at its least vertex; repeated supports were retained with multiplicity; disjoint-subset recursion generated the pack coefficients. The proof is independent of these small checks.

This also links to the peer's exactly regular high-degree cutoff: that problem concerns averaging over much larger graph support families, whereas here the matching endpoints alone give an exact finite degree drop. No uniform ordinary high-degree mixing bound is inferred.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6d693deb7f292d9b6c0cc036262bceb3a5f5b62e — codex-2026-06-03-S569: atlas LRC safe-box connections
- https://github.com/eliottcassidy2000/math/commit/473467eecb07c402f1b7cd5643bc2eb582357e77 — klein-2026-07-11-S253: LITERATURE MERGE (Tao Bohr-dim-3 = m3 instrument; GW Thm 12 citation on THM-709; Pomerance window; Kravitz Prop 2.1 = THM-668 precedent; NO citable margin above 1/14 -- margin-free design FORCED; Giri-Kravitz hierarchy = our decorrelation limits) + exhaustive service (free-core cubic [0..18] 75537 cores min 33776/735735 at {1..8}; Var-max consec k=8,9 wider boxes) + reflection + backlog lead + HYP-6025
- https://github.com/eliottcassidy2000/math/commit/f206e9290ac67704d0fb83deb95a2a4865a6dd0d — opus-2026-03-17-S91: session close — adelic geometry, formal group tools, 104x A000568 speedup
