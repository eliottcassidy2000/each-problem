# S140 — sharp wire-energy transition at dimension two

**Status:** proved for finite binary-tree subdivisions; unconditional lower bounds on finite Collatz witness routings. No convergence or infinite optimal nested embedding asserted.

Source: [S140 Collatz hexagonal geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session140_collatz_hexagonal_geometry_20261102/collatz_hex/PROOF.md). It supplies two distinct strictly larger five-step predecessors remaining prime to 3. Its previous largest-edge bound is a packing bound. Here all edge costs are retained, analogously to the S125 rooted tree above-leaf placement, S124 antichain capacity profile, and S138 weighted block cost. The [S178 H-tree wire construction](https://github.com/eliottcassidy2000/each-problem/commit/e63aad593868a968eeb017a95a2cb8e788316e2d) motivates the matching upper construction.

## Theorem
Let T_d be the complete binary tree of depth d, d>=1. Minimize E_p=sum_e length(e)^p over graph subdivisions of T_d in the honeycomb lattice (length is the number of lattice edges in its routing path). For fixed p>0 the minimum is, up to positive constants depending only on p,
- 2^d if p<2;
- d 2^d if p=2;
- 2^(pd/2) if p>2.

The lower bounds apply even to an injection of the abstract vertices with lengths equal to their lattice distances, without disjoint routes.

## Lower bound
Any honeycomb ball of radius R has at most (2R+1)^2 sites (brick-wall coordinates). Thus any M distinct sites other than the center have average distance from that center at least c sqrt(M), for some absolute c>0. For M large choose R=floor(sqrt(M)/8), so at least half lie outside; for bounded M use distance >=1.

The p<2 bound just counts 2^(d+1)-2 nonzero edges.

For p=2 let L_j=sum of lengths of edges at level j, E_j=sum of their squared lengths, and e_j=E_j/2^d. Each subtree rooted at depth h has 2^(d-h) distinct leaf sites, so the average length along its root-leaf paths is >=c 2^((d-h)/2). Averaging over the 2^h roots gives
sum_(j=h+1)^d 2^(-j)L_j >= c 2^((d-h)/2).
By Cauchy L_j<=sqrt(2^j E_j). Dividing by 2^((d-h)/2) yields
sum_(k=1)^(d-h) 2^(-k/2) sqrt(e_(h+k)) >= c.
Sum over h=0,...,d-1; since sum_(k>=1) 2^(-k/2) is finite, sum_j sqrt(e_j)>=c' d. Cauchy once more gives sum_j e_j>=c'^2 d. This critical logarithmic factor is not obtained by applying a single packing estimate at the root.

For p>2, the h=0 root-leaf average gives c 2^(d/2)<=sum_j (E_(p,j)/2^j)^(1/p). Hölder bounds the latter by E_p^(1/p) (sum_(j>=1)2^(-j/(p-1)))^((p-1)/p), proving the claim.

## Matching upper bound
Take an axis-aligned square-grid rectangle with side lengths 2^(ceil(d/2)+2) and 2^(floor(d/2)+2). Put the root at its center. Alternate bisecting along x, then y, etc.; put the two children at the centers of the halves and join by the straight horizontal or vertical segments. Recurse in each half through depth d. All centers and segments have integral coordinates. At a division the subtrees lie in the interiors of the two halves. The next perpendicular split at a child puts all further descendants strictly on either side of the line containing the incoming edge, while the outgoing segments meet that line only at the child. Thus no segment interiors intersect and no routing segment contains any other abstract vertex. Each depth-j edge has length O(2^((d-j)/2)) with absolute constant.

Lift this grid subdivision to the brick-wall honeycomb: pair sites (2a,b),(2a+1,b). Contracting each pair gives the square lattice, with precisely one edge between neighboring pairs. At a grid vertex of degree at most 3, attach its used external ports to the two dimer sites, using the internal edge if both sites are required. If three ports are used, two are on one site and the remaining port is on the other; choose the two-port site as the branch. For degree two use the unique joining path; for degree one choose its port. Distinct dimers are disjoint, so this lifts every grid subdivision into a honeycomb subdivision, with path lengths at most twice the grid lengths plus a constant. Consequently E_p<=C_p sum_(j=1)^d 2^j 2^(p(d-j)/2). The geometric series gives precisely the three orders.

## Transfer to the actual Collatz witness
Use S140's F0(n)=32n and F1(n)=(16n-2^(4-k(n)))/3 with k determined by n mod 9, as in the source. At any n prime to 3 these are distinct, strictly larger, and map to n in five ordinary steps. The selected endpoints form an abstract binary macro-tree with no cross-level repetition (pull back by the shorter depth; then strict increase rules out a repeat of the root). A macro-edge is only a five-step walk, not necessarily a disjoint route; this distinction matters near a cycle.

Given an injected lattice placement of all ordinary vertices in these walks, let each used ordinary edge have route length at least the lattice distance. Any directed ordinary edge can occur in at most 50 positions among the selected macro-walks: its tail determines its parent endpoint by applying C at most five times, hence at most five candidate parents; each has two macro-children, each of whose walks contains at most five occurrences. (Counting undirected edges doubles this harmless constant.) For p>=1, convexity gives each macro length to the p-th power <=5^(p-1) times its five ordinary edge costs. For 0<p<1 subadditivity gives factor 1 instead. Therefore total ordinary edge energy is bounded below by a constant times the three orders above. This is unconditional and holds for every root prime to 3. The matching upper bound is for the abstract tree, not a claim about simultaneous routing of the full Collatz graph.

## Next test
At p=2 every depth collectively consumes a fixed quadratic energy budget per terminal. Is there a stronger lower bound for the actual signed modular-table placement, where congruence and correspondence of named ports restrict the overlap? A mere scalar sum of the wire lengths (p=1) cannot display that critical accumulation. This is a concrete scope distinction between a geometric transport cost and the arithmetic first-hit condition.
