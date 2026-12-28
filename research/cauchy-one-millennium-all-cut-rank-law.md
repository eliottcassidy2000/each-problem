# All-cut sharp incidence-rank law for the complete permanent ledger
Extending the preceding [balanced-cut proof](https://github.com/eliottcassidy2000/each-problem/commit/7766cc40ecd0b911f1089d35ee82c920ec201281) for ONE ~ Millennium §6.2.

For any r≥2 and red edge count e with 1≤e≤r²−1, put q=min(e,r²−e). The exact minimum cut syndrome rank over all partitions with these sizes is
lambda_min(r,e)=min(ceil(2 sqrt(q))−1, r−1+1_{r∤q}).
This is a literal cut-profile law, not a lower bound on every compressed algorithm.

Proof. As before lambda=2r+1−c_R−c_B. If one color connected, the rank of the other is at least ceil(2sqrt(q))−1 by its component edge bound. If both disconnected and there are isolates, isolate sets are disjoint on the same shore and lambda=r−1+a, where a is the number of nonmonochromatic rows (or columns). If q not divisible by r, at least one row or column must be nonmonochromatic. If neither color has isolates, both have at most two components, yielding lambda≥2r−3≥r for r≥3; r=2 check directly.

For the upper bound, assume q≤r²/2 by exchanging colors. If the first expression f=ceil(2sqrt(q))−1 is no greater than the second, then f≤r. Take a nearly balanced bipartite subgraph on f+1 vertices, with enough potential edges because floor((f+1)²/4)≥q. It can be connected with exactly q edges: q≥f, choose a spanning tree and add arbitrary unused edges. For r≥3 this uses fewer than r vertices on each shore, so the complementary color has isolated vertices of the sparse color on BOTH shores and is connected. Its cut rank is exactly f. The r=2 case is direct.

If the second expression is strictly smaller, q≥r (since for q<r, ceil(2sqrt(q))−1≤r) and q≤r²/2. Color q div r full rows red and one partial red row if needed, remaining rows blue. There is at least one full red row and one full blue row (the r=2 midpoint is direct). Each color connects all right vertices into one component. Exactly zero or one left row is nonmonochromatic, so lambda equals the second expression. This proves sharpness, including the special dip at multiples of r. QED.

All nontrivial cut sizes through r=4 were enumerated; observed minima for q=1,...,floor(r²/2):
[{"r":2,"mins":[1,1]},{"r":3,"mins":[1,2,2,3]},{"r":4,"mins":[1,2,3,3,4,4,4,3]}].
This exact profile prices every literal ordering cut at a given cut size; it does not prove a polynomial evaluation in the presence of hidden quotient states. No unrestricted complexity conclusion.
