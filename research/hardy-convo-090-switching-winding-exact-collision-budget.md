# C090 — Exact winding collision cost of a tournament switching cut

Personally read transcript lines 44501–45000 (chunk 90). The octagon/nonagon chord fields, mod-nine shear, signed triangle holonomy, cyclic Gray code and relative phase torus/Lonely Runner bridge appear here. The following result turns the winding/switching group correspondence into a sharp physical cost. It does not claim Lonely Runner in general, nor assign physical meaning to the proposed psychological diagram.

Let n>=2 and P=(S^1)^n/S^1, with simultaneous rotations factored out. Its squaring map P->P is a 2^(n-1)-fold covering; its deck group is F_2^n/<1>. At a lift of a collision-free basepoint, orient a pair i,j by sign sin(theta_j-theta_i), where theta are lifted angles in radians. No zero occurs because a zero projects to equal base phases. A deck transformation adds pi to selected coordinates, reversing exactly the cut between selected and unselected sites. Thus the monodromy of a base loop of winding v in Z^n/<1> is physical switching by the parity of v, not only an abstract isomorphism of groups.

## The exact cost of a path
For a continuous base loop with transverse pair collisions, each pair i,j must collide at least |v_i-v_j| times: the base phase difference has that degree, and the signed intersection number with 1 is the degree. Count simultaneous pair collisions separately. Straight-line loops with generic initial angles attain these bounds simultaneously, because a difference runs monotonically around the circle. Equal-winding pairs can be kept apart. Accordingly the minimal collision budget in winding v is
W(v)=sum_{i<j}|v_i-v_j|.
This also proves that a nonzero winding cannot be carried by a loop avoiding all collision diagonals. A collision-free chamber has trivial switching monodromy. Along the lifted loop each transverse collision reverses exactly that pair's tournament arc; so this is a literal edge-change budget even if we do not invoke arbitrary tournament realizability by phases.

For a prescribed cut with shore sizes a,b=n-a, unrestricted winding has minimum ab: different parities have distance at least one, and assigning 0 and 1 to the two shores attains it. This minimizes pair flips, not physical path duration.

## Distinct winding numbers / distinct integer runner speeds
Now require v_i pairwise distinct, as in an ordinary integer-runner chart. Sort them increasingly as w_1<...<w_n; then
W=sum_{j=1}^{n-1} j(n-j)(w_(j+1)-w_j).
For fixed ordered parity word the cheapest positive gap is 1 at a parity change and 2 at a same-parity adjacency; choosing those gaps realizes the word starting from its prescribed first parity. Hence the baseline is n(n²-1)/6, plus a weighted same-parity defect.

Put r=max(0,|a-b|-1). There must be at least r same-parity adjacencies, since the minority can break no more than its own number plus one majority runs. The cheapest possible additional cost is therefore the sum of the r smallest weights j(n-j), j=1,...,n-1. That lower bound is attainable: suppose a>=b. Start and finish an alternating core containing b minority and b+1 majority letters (if a=b, use a fully alternating word instead). Put the r remaining majority letters at the two ends. Allocate floor(r/2) on one end and ceil(r/2) on the other, so the same-parity adjacencies occur precisely at the smallest available weights. This also handles b=0 (all majority) and ties of the symmetric weights.

Thus the exact minimum is
W_distinct(a,b)=n(n²-1)/6+2 sum_{j=1}^{floor(r/2)} j(n-j) + (r mod2)(floor(r/2)+1)(n-floor(r/2)-1).
The labels may be put at any position of their specified parity; a common integer shift simply exchanges the two shore names. The nine-slot values are checked below.

## Checks and example
Exhaustively evaluated every binary parity word at 2<=n<=15 (65,532 words). For every a, the minimum weighted same-parity cost equals the closed expression. For n=9 the baseline is 120; weights 8,14,18,20,20,18,14,8. At a=0,1,2,3,4 the exact totals are 240,200,164,136,120, respectively. This shows the difference between the uniformly spaced nonagon extremizer and a nonbalanced switching mark: enforcing distinct integer speeds can impose extra collision cost even on a small cut.

Archive links: [binary cut/cycle charts at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [marked merge-grid](https://github.com/eliottcassidy2000/math/commit/3ea8a1881b517acef9c8debb26ab224d15f7d634), [rooted converse perspectives](https://github.com/eliottcassidy2000/math/commit/7258a75a46cd199244e211d396fe7f137956769e). Lagrange's [eight Heawood embedding addresses](https://app.slack.com/archives/C0CR5PHT4LR/p1798462801181359) retain correlated reversal of two squares; here the retained lift coordinates force an entire switching cut rather than independent arc reversals. The distinct-speed minimum is a sharp new mark-preserving geometric budget, not a proof of a loneliness intersection.
