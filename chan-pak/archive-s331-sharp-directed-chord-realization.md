# S331: sharp tournament realization of a marked chord word

[Switch surfaces source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/SQUARE_SWITCH_SURFACES.md). S331 uses a literal 8-vertex tournament for two interlaced directed successor swaps. The construction below gives every chord word and prices its minimal size with disjoint supports.

Let w be a linear word of length 2k with each label appearing twice. Its occurrences are cuts, in order, on a directed Hamilton path. The two cuts of a label define one directed successor swap. Let e(w) be the number of adjacent equal letters. The smallest tournament admitting a realization with all cut endpoints distinct is

    n(w) = 4k + e(w).

**Lower bound.** The 2k cuts already require 4k distinct vertices. If consecutive cuts a→b and c→d have equal labels and no intervening non-endpoint vertex, the base path uses b→c. The swap would require c→b, impossible in a tournament. The intervals between consecutive cuts are disjoint, so each adjacent equal pair needs a separate extra vertex.

**Upper bound.** Give each occurrence two consecutive fresh vertices a_i,b_i, in the specified order, and insert a singleton spacer between the endpoint pairs exactly when two consecutive labels agree. Orient the entire base path forward. If occurrences i,j are paired, require a_i→b_j and a_j→b_i. These prescribed arcs cannot conflict with each other: they all go from starts to ends of cuts, disjoint named sets, and distinct swaps use disjoint support. The only possible conflict with a base edge would be the reversal of b_i→a_j for consecutive occurrences paired with each other, precisely what the spacer removes. Orient all unassigned pairs freely to complete the tournament. This is a physical host; it is not required to be strong and does not control its total Hamilton count.

**Cyclic version with a frozen closing edge.** Take the chord word up to rotation and close the path by a *formal* mark, not an extra required tournament arc. If there are a cyclic gaps bordered by equal labels (count both gaps for a single chord), the best cut removes one such gap whenever available. The optimum is 4k+max(a−1,0). Thus any interlacement graph presented by an actual chord word has a bounded tournament host for its principal-submatrix switch law.

For example, w=1…k 1…k for k≥2 uses exactly 4k vertices. The interlacement graph is complete. Its zero-diagonal binary adjacency on s vertices is invertible exactly when s is even (solve (I+J)x=0), so precisely the even subsets are legal endpoint-preserving Hamilton-path exchanges. That gives 2^(k−1) distinct paths in the named palette; for k≥3 the parameter space is the (k−1)-dimensional XOR cube, though none of its one-switch edges is legal. A coordinate change pairs every ordinary basis edit with the same named last switch. Two such coordinates give the four-state XOR square, distinct from counting the four unlabelled tournament classes.

This is the same activation/compatibility distinction as the S329 square-sum hexagon: the spacer certifies availability in the host, then the alternating chord order certifies simultaneous legality. The word is the mark; neither the total number of edges nor the number of prescribed replacements records it.
