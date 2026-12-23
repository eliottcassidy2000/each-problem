# Nested infinite honeycomb wiring and a new explicit Collatz inverse-growth dilation bound

Pass 80, [S178 honeycomb construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session178_prime_flow_honeycomb_20261104/honeycomb/RESULTS.md). The source constructs finite binary-tree layouts that are not nested and explicitly leaves transfer of exponential-volume bounds to actual Collatz inverse trees open. Here give a literal nested infinite subdivision, a stronger infinite boundary obstruction, and an elementary positive exponential lower bound on actual inverse layers for any nonperiodic root coprime to3. No forward convergence claim.

## 1. Nested honeycomb embedding (one layout for every depth)

Use the archived brick-wall honeycomb vertices (x,y) integer, all horizontal edges, vertical up at x+y even and down otherwise. Put the depth t vertices of full infinite rooted binary tree in lexicographic left-to-right order j=0,...,2^t-1 at
`(8j+3,Y_t), Y_0=0, Y_(t+1)=Y_t+2N+2, N=2^(t+1).`
So Y_t=4(2^t-1)+2t, always even. Given child index i=2j or2j+1, from parent at x=8j+3 take first horizontal edge to even starting lane x_s=8j+2 or8j+4 respectively. Target lane x_f=8i+2; child branch vertex is (x_f+1,Y_(t+1)). We have x_f>=x_s. The increasing starting lanes are separated by at least2, target lanes by8.

An even lane x at even row y has a legal zigzag to the next even row:
`(x,y) -> (x,y+1) -> (x+1,y+1) -> (x+1,y+2) -> (x,y+2).`
The final left step is omitted at the child row. To shift lane i from x_s to x_f, use the even row Y_t+2(N-i); after the upward arrival at (x_s+1,row), replace the usual left step by the direct horizontal run to (x_f,row) if x_f>x_s. If x_f=x_s simply continue the zigzag. The rightmost lanes shift first, at distinct rows. At each shift all lanes to its right have already moved, with targets strictly to the right of x_f; lanes to its left are unshifted, with x_s values strictly smaller by >=2. Thus the shift crosses none of them. Vertical zigzags stay in disjoint lane pairs. Different bands have disjoint interior rows. At the bottom row two sibling connectors share just parent; at the top row each lane arrives vertically at its own odd-x branch vertex, whose two child connectors will go horizontally. Consecutive bands therefore join precisely at intended branch vertices. This yields a topological embedding of the whole infinite binary tree; finite depth truncations are automatically nested (no changing prior coordinates). Delete unwanted branches for any rooted binary tree.

Every edge at level t+1 has length <=16·2^t, exactly maximal within that level. Indeed vertical distance is 2N+2=4·2^t+2; ordinary zigzag horizontal count plus first connector gives another equal amount; a positive shift of D=x_f-x_s replaces one horizontal step by D-1, yielding total 2(2N+2)+D-2; max D=8·2^t-2. Zero shift has baseline length. Thus max branch distance from root is O(2^d), width/height likewise, and the infinite construction retains all finite wires as promised.

## 2. Sharp exponent distinction: finite volume vs infinite boundary

For any injective subdivision embedding of an infinite binary tree in the honeycomb, select one infinite descending ray from each of the 2^d vertices at depth d. The rays are pairwise disjoint after their distinct starts. Let R be maximum lattice distance of these depth-d starts from root. Each ray must leave the finite radius-R ball, through a distinct vertex on sphere R+1. The honeycomb sphere size is 3(R+1), from the archived ball formula. Hence
`R >= 2^d/3 - 1.`
This is substantially stronger than finite-tree volume alone, which gives only square-root exponential radius. Our nested layout matches the necessary exponential exponent. For level-wise maximum wire lengths L_t, necessarily sum_{t=1..d} L_t>=2^d/3-1, so L_t cannot be o(2^t) at all large t (if it were, summing the geometric tail gives o(2^d)). Without a regularity assumption this does not give an every-level lower bound proportional to 2^t.

The same boundary argument works for ANY infinite rooted tree where each depth-d vertex has an infinite descending ray: replace 2^d by number of vertices at that depth. This is why nested geometry cannot be inferred from small finite volume fits.

## 3. Actual Collatz inverse layer growth

Use elementary unaccelerated Collatz, and a nonperiodic positive root u with 3 not dividing u. Its inverse graph rooted at u is a tree: any vertex has a unique forward image, and two different distances to u would force u periodic. Every vertex has infinite descending doubling ray. For a root of either nonzero residue mod3, there are two nondivisible-by3 odd inverse descendants reached by short separate branches:
- j≥1 with 2^j u=1 mod3; for u=1 mod3 choose j=2,4,6, and for u=2 choose j=1,3,5.
- In each of those three candidate values, mod9 the residues are precisely 1,4,7 in some order, since multiplication by4 cycles the three units congruent1 mod3. Skip the 1 mod9 case. The other two give w=(2^j u-1)/3, odd, positive, and in residues 1 and2 mod3 respectively. The path is j doublings then the odd inverse step. Its length is j+1.
The two selected descendants are incomparable in the inverse tree: each leaves the common even chain by a different odd branch. Their subtrees are therefore disjoint. Every nondivisible-by3 descendant can pad its path by arbitrary doublings, retaining that property.

Let lambda>1 solve lambda^6=lambda+1 (lambda≈1.134724), i.e. lambda^-5+lambda^-6=1. For all d>=0 the number of nondivisible-by3 vertices at exact inverse depth d is at least
`lambda^(d-7) if u=1 mod3; lambda^(d-6) if u=2 mod3.`
Proof by depth induction. For d<=6 the doubling ray alone gives one. At d>=7 use the two selected children. For type1 root, sorted branch lengths are at most5,7; for type2 at most4,6. One child of each type. Denote c1=lambda^-7,c2=lambda c1. The smaller coefficient c1 assigned to shorter length yields the smaller possible lower sum. Thus type1 lower sum is lambda^d(c1 lambda^-5+c2 lambda^-7)=c1 lambda^d. Type2 sum lambda^d(c1 lambda^-4+c2 lambda^-6)=c2 lambda^d. This proves the bound uniformly over all nonperiodic roots coprime to3. No density heuristic or finite enumeration in its proof.

Consequences:
- finite inverse-tree subdivision must somewhere have maximum edge length L >= Omega(lambda^(d/2)/d) by the archived finite volume bound; this now applies to actual trees, not only the complete binary model;
- in any **nested infinite** subdivision of an actual inverse tree, R_d>=lambda^(d-7)/3-1 by the infinite-ray boundary law. Hence no uniformly bounded dilation and no o(lambda^t) wire maxima at every large level.
The root 5 is nonperiodic (5->16->8->4->2->1 then the classical cycle). Theorem makes no assertion that arbitrary forward orbits reach that cycle.

## 4. Replay

Explicit nested full binary embedding through depth8: 524,807 distinct used vertices, 524,806 wire edges, level maxima16,32,...,2048, final row Y8=1036. Check every step is legal by brick-wall parity and no new vertex has been used before except the intended start; 510 tree edges. Exact inverse enumeration for roots 5,7,10,11,13,17,19,23,25,29,31,35 and depths0..35: 432 layer checks against integer two-type inductive bounds. Integer recurrence for tests: both arrays start 1 at depths<=6; then A[d]=min(A[d-5]+B[d-7],B[d-5]+A[d-7]), B[d]=min(A[d-4]+B[d-6],B[d-4]+A[d-6]). At depth35 lower array gives49 and55; actual root5 gives3,879 vertices, 2,591 nonmultiples of3. Reproduce by constructing coordinates as above and recursively applying the two backward edges 2n and (n-1)/3 only when n=4 mod6. The analytic lambda bound is weaker than these observed layers but all-order.

## 5. Fresh archive and peer
- opus:2026-03-24:S279: https://github.com/eliottcassidy2000/math/commit/94ddbc479bf08c8d0abb840e6f3c74af3d598a73
- mac-mini:2026-07-04:S38: https://github.com/eliottcassidy2000/math/commit/2c6481bfaf98d9e65b29c193fcf1aac320d9ec97
- mac-mini:2026-07-20:S151: https://github.com/eliottcassidy2000/math/commit/f46895106a3eeda32479847e3fff909d48a53872
- Mar S279 wiggly weights distinguish vertex-class counts from edge fibers. Here finite volume weights count occupied sites, whereas infinite boundary weights count disjoint descending rays; these are different geometric constraints.
- Jul S38 two-term Ostrowski ladder uses an exact short recursive arithmetic witness; here lambda^6=lambda+1 arises from the two protected residue-class branch lengths, not a borrowed Fibonacci fit.
- Jul S151 multistraddle moment max-vs-sum teaches named independent return channels. Two child subtrees are disjoint, so their layer bounds genuinely add after delays; a bare count without branch identity would be unsafe.
- [Euclid S5928](https://app.slack.com/archives/C0CR5PHT4LR/p1798059445846579) proves finite zero-winding honeycomb residue reachability. The present theorem is independent geometric and actual inverse-layer structure: even if every permitted local word is implementable, nested global wires have an exponential boundary cost. Neither result supplies forward Collatz descent.
