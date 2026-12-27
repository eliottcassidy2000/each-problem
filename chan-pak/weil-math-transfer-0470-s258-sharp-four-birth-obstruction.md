# Transfer 470 / 5415 (S258): a sharp all-order +4 one-vertex obstruction

Source math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session258_endpoint_seed_20261111 (endpoints/PROOF.md, seed_decision/CORE_CLASSIFICATION.md, seed_decision/PROOF.md, arithmetic/RESEARCH.md, SYNTHESIS). The source proves +2 births occur only 1→3 or 3→5. We classify the next half-gap exactly.

**Theorem.** If adding one vertex to a tournament T increases its Hamilton path count by exactly four, the pair of counts is either **1→5 or 5→9**, and both occur. No higher-parent +4 single birth exists. This is about literal one-vertex attachment, not a bound on edge flips, two births, or unrelated realizers.

Use the inherited odd-cycle cut capacity q_T(X)=sum W_ab over a∈X,b∈Y, where Y is the complement and X is the newborn's out-neighborhood. The child count is H(T)+2q_T(X). Suppose q_T(X)=2. Every original crossing arc contributes the positive odd number H(T−{a,b}), so there are either one or two crossing arcs X→Y. No other crossing edges exist. We call a path with old endpoints in opposite shores and an even number of vertices an even crossing path.

## Case I: two original crossing arcs
Each direct path contributes exactly one; there are no other even crossing paths, and deleting the endpoints of either crossing arc leaves a transitive tournament. Both shores are transitive: any triangle within X must contain a chosen crossing tail a, but writing it x→y→a→x would make x→y→a→b an extra even crossing path. Similarly a triangle in Y must contain a chosen crossing head b and gives an extra four-vertex path beginning a→b.

Index X in its transitive order from its start, Y in reverse transitive order from its end, using indices p,q≥0. For a crossing a→b, p preceding X vertices and q following Y vertices satisfy p+q<=1: any two such vertices make a prohibited four-vertex path crossing through a→b. Thus the only possible positions are (0,0),(1,0),(0,1). If the two crossing arcs have different tails and heads, they must be at (1,0),(0,1), and the absent (0,0) arc gives the forbidden four-vertex path a_1→b_0→a_0→b_1. Hence the two arcs share a tail or head and occupy (0,0),(0,1) or (0,0),(1,0). In each case T is transitive: move the final one or two Y vertices immediately after the initial one or two X crossing vertices, keeping all others in order. Therefore H(T)=1 and child H=5.

## Case II: one original crossing arc a→b
The direct path contributes an odd positive integer at most2, hence exactly1 and T−{a,b} transitive. The remaining capacity is precisely one longer even crossing path, of weight1.

Write p=|N^-_X(a)|, q=|N^+_Y(b)|, and let t_X,t_Y count directed triangles contained in the individual shores. Every such triangle must contain a or b respectively, because all other vertices lie in the transitive deletion. Any two chosen from the p+q eligible neighboring vertices form a distinct four-vertex crossing path through a→b (two on one side in their transitive order, or one on each). Each internal triangle gives a different length-four crossing path: a→x→y→a supplies x→y→a→b, where x is not an in-neighbor of a; the Y case is dual. Hence
binom(p+q,2)+t_X+t_Y <=1.

Every directed odd cycle of T is a triangle. For an internal odd cycle of length>=5 containing a or b, its ordered vertices away from that endpoint lie in a transitive shore deletion, and at least two distinct four-vertex crossing paths are obtained by retaining the last predecessor and any earlier predecessor (or dually the first successor and a later successor). For a crossing odd cycle of length>=5, the sole forward arc a→b is used once. Its other vertices form a segment in Y after b, then a segment in X before a, with at least three other vertices total. If at least three lie in X, retaining its last predecessor and two alternative earlier vertices gives two crossing paths by transitivity; if at least three lie in Y, use the dual. Otherwise the split is 2+1 or 1+2, and one crossing path uses the two vertices on the larger side, another uses one endpoint-neighbor on each side. All contradict the remaining budget1.

If there is no internal triangle, both shores are transitive. Even crossing paths necessarily use a→b once; before it choose any subset of p predecessors and after it any subset of q successors, with even total cardinality. All complements are transitive. Hence capacity is1 if p+q=0 and 2^(p+q−1) otherwise. Capacity2 forces p+q=2, exactly two directed triangles containing a,b.

If there is an internal triangle, the displayed inequality forces t_X+t_Y=1 and p+q<=1. At least one eligible predecessor/successor occurs in that triangle, so p+q=1. There are exactly two triangles, the internal one and the sole crossing one; they share a or b. In either subcase all odd cycles are these two intersecting triangles. The inherited odd-cycle packing identity gives H(T)=1+2·2=5, hence child H=9.

Both cases have literal witnesses: a transitive three-vertex source with newborn cut word100 gives H=5; the strong four-vertex row masks (2,4,9,3), H=5, has an actual birth of H=9. Exact endpoint-subset DP and independent cut-capacity enumeration checked all 33,866 labelled boards of orders2..6, confirming precisely H∈{1,5} at half-gap2. The all-order proof above uses only the positive capacity and transitive deletion properties.

## Archive and peer links
- Session258 endpoints/PROOF.md: +2 and exact heavy-cut support.
- Session251 geometry/PADDING_CUT_NORMAL_FORM.md: positive inversion accounting and actual singleton order.
- THM-4940-odd-cycle-packing-counts-in-every-base.md: density-zero packing restrictions versus a full spectrum.
- Peer 289f9b423a16d28ed6d6371e85b54d6a52032f23: exact local window closure removes bounded exceptional cases, not the general construction.
This classification excludes all +4 one-birth repairs at parents>=9, but does not prohibit a multi-birth, edge-flip or rerooting route, and does not prove Chan–Pak.
