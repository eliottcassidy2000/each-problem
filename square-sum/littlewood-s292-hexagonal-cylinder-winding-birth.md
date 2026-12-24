# Three reflection colours as a hexagonal cylinder: exact minimal winding and birth

**Pass 204/5413 · S292 · 2026-12-24. Proved all-order topological/graph-geometric bridge and exact finite positive birth theorem.**

Source [S292 guarded reflections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session292_triple_bridges_20261113/square_sum/PROOF.md) explains first births of contractible three-colour hexagons (ABCABC) and guard intervals. We study a different cycle type: **winding around a quotient of the infinite hexagonal lattice**, in a two-residue component of a three-colour sum graph. This directly realizes the triangular/hexagonal/one-dimensional odd/even bridge rather than matching their numbers. The first winding can be much longer than the local hexagon.

## 1. Cylinder dictionary

Fix distinct positive integer targets A<B<C. Put d=gcd(B−A,C−A), a=(B−A)/d, b=(C−A)/d; 1≤a<b, gcd(a,b)=1. Work first on all integers, with edges x↔s−x for colours s∈{A,B,C}, excluding loops. Each reflection sends residue r mod d to A−r mod d. Fix r with 2r≠A mod d (the two shores are distinct; fixed-residue components are excluded from the result). Write

    plus vertex x=r+dX,
    minus vertex y=A−r−dY.

Then the three colours are precisely edges from plus X to minus Y=X, X−a, X−b. Thus this component is the quotient of the hexagonal graph on plus/minus copies of Z², with edges

    (+,u) to (−,u), (−,u−e1), (−,u−e2)

under translation by the primitive vector v=(b,−a). Indeed π(u)=a u1+b u2 maps onto Z with kernel Zv. The lifted graph is connected (two-step plus moves ±e1,±e2 generate), and the quotient is exactly the two-residue component. There is no assertion that the same quotient is injective onto a fixed-residue component, where the two shores can fold together. The planar hexagonal graph has its familiar regular tiling; the primitive translation quotient gives a cylindrical cell complex. Two-step plus moves generate the associated triangular lattice.

Define winding of a closed quotient walk by lifting from any plus vertex: its terminal displacement in the cover is jv for a unique integer j. This is integer homology in the cylinder. A contractible hexagon has j=0. The positive/negative sign is orientation dependent, but |j| is intrinsic. A square-sum positive-window graph is an induced subgraph of this integer reflection graph, so all its winding cycles inherit the same bounds.

## 2. Exact shortest nonzero winding and necklace count

**Theorem.** In the unrestricted integer two-shore component, the shortest nonzero-winding simple cycle has length 2b. All positively winding shortest cycles arise from b two-step moves, exactly a moves e1−e2 and b−a moves e1 in any cyclic order; negatively winding cycles are their reversals. The number of unoriented shortest winding cycle types modulo translations along the cylinder is binom(b,a)/b.

Proof: a two-step move changes the first cover coordinate by at most one. A closed quotient walk with winding j≠0 has first-coordinate displacement jb, so has at least |j|b two-step moves. Equality at b moves forces every first-coordinate change +1 for positive winding, leaving only e1 and e1−e2. Their sum v forces exactly a of the latter. Conversely any ordering of those increments has displacement v and is closed in the quotient. In the integer plus-coordinate, the moves are +a and a−b; a proper contiguous subword cannot have sum0 because coprimality requires the full proportion of a negative moves and b−a positive moves. Hence plus vertices on the cycle are distinct. The second arc of EVERY two-step move has colour B; its minus coordinate is next plus coordinate minus a. The minus vertices are therefore distinct, and distinct shores prevent cross-parity collisions. This is a simple cycle. Each cyclic move word is primitive by coprime multiplicities; cyclic shifts are precisely changes of starting plus vertex modulo translation. Reversal changes winding sign so choosing positive winding counts unoriented cycles once. Thus the ordinary necklace count is binom(b,a)/b.

For b=2 this permits a 4-cycle (the three targets form an arithmetic progression); for b≥3 local contractible hexagons are the short surface faces and the shortest winding loop has length≥6. The cylinder is not a tree and neither local face count nor an unguarded reflection word detects this global winding length.

## 3. Exact positive-window first birth for a shortest winding cycle

For a chosen two-shore residue r, let W=d(b−1)=C−A−d. Let P be the smallest actual plus vertex of a shortest cycle. Necessarily the plus-coordinate moves visit all b distinct residues modulo b: both moves are congruent to +a mod b, and a is coprime to b. Thus the span between smallest and largest actual plus vertex is at least W. This bound is attained by choosing their successive normalized coordinates to be the least residues

    0, a mod b, 2a mod b, ..., (b−1)a mod b,

lifted as x_j=P+d(ja mod b). Their consecutive differences are exactly +da or −d(b−a). The associated minus vertex between x_j and x_(j+1) is B−x_(j+1). Both shores have span W, plus minimum P, minus minimum B−P−W.

The literal positivity requirement for this balanced construction is P≥1 and B−P−W≥1. Hence the first order N in [1,N] at which any shortest winding cycle in this residue component is possible is

    min_(1≤P≤B−W−1, P≡r mod d) max(P+W, B−P).              (1)

An empty domain means no positive shortest winding cycle at any N. Proof of minimality: for an arbitrary shortest winding word let plus minimum P and span W'≥W. Its minus set is exactly B minus the plus set, since every second arc has B colour. Thus its positivity interval for P is contained in the displayed interval, and its maximum vertex is max(P+W', B−P)≥max(P+W,B−P). The balanced construction realizes equality in the latter bound for every legal P. This is a sharp birth formula, not asymptotic. For a fixed residue, the best P is the permissible residue closest to (B−W)/2, truncated to its positivity interval.

A chosen shortest cyclic move word also has its own exact count in [1,N]: if its plus span is W' in actual units, the translations preserving the positive window are exactly

    max(1,B−N) ≤ P ≤ min(B−W'−1,N−W'),
    P≡r mod d.

Choose the cyclic representative whose first plus vertex is smallest; this is unique. Each translated cycle counted once, since positive winding fixes traversal direction. Thus summing these interval counts over primitive necklace words is an exact finite-window enumeration of all shortest winding cycles for the chosen shore. Counting both r and A−r would duplicate the same component; only one representative shore should be used.

## 4. Literal square-sum example and finite controls

Take square targets (64,100,144)=(8²,10²,12²). Here d=4,a=9,b=20. Choose r=3, opposite shore r'=1. W=76, the first N by (1) is 89 (P=11). A literal 40-cycle, every edge one of those three square colours, is

    11,53,47,17,83,61,39,25,75,69,31,33,67,77,23,41,59,85,15,49,
    51,13,87,57,43,21,79,65,35,29,71,73,27,37,63,81,19,45,55,89,11.

All distinct before return, minimum11, maximum89. The two shore residues are constant and distinct. No shorter noncontractible cycle, nor one of length40 before N89 in this fixed residue component, can exist. This is **not** a global square-sum girth or Hamilton cycle statement; other square targets and other components may have many cycles earlier.

Finite exact independent check: for A=5..30, p=B−A,q=C−B both1..8, d≥2, b≤10, each nonfixed residue r, enumerate all move words of length b with a negative increments. Enumerate every legal integer translation of their plus sets, form minus sets B−plus, verify distinctness and max height; compare best literal birth to (1). 1,248 residue/target cases and 21,156 realized cycle translations agree (including absent cases). The general proofs, not the census, establish all orders.

## 5. Structural dictionary

S292's all-word affine guard and ABCABC hexagon describe surface faces; the two-shore cover now identifies a global cylinder coordinate from the same reflection law. S285's stellohedral coherence shows why local faces without a global winding read can miss a loop; S274's cut-gauge cycle basis retained actual named charge. S291's 13-read port carrier separates full endpoint legality from raw occupancy, here reflected in positivity and two-shore collision guards. Erdős's S232 fibbinary mixed-cycle bank likewise recovers an actual integral residual by retaining the named compatibility graph, rather than a scalar count. The two-residue quotient really is hexagonal/triangular geometry; whether a physical Collatz or tournament selector admits a corresponding winding carrier that changes its target is separate and open.
