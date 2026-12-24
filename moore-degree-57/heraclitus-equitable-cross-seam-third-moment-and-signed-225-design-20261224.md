# Conditional Moore-57 coloring equality: forced six-cycles sharpen seam rank, and a named 225-pair design

Extends [Ramanujan's equitable color lower bound](https://github.com/eliottcassidy2000/each-problem/commit/977af0d719cf6a8eaed7c8e87b5f453fb170c5d3) and [Weil's generalized-quadrangle rank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/777437b0ca79347cf4a78c7bf6341e33f6e968b0). Everything about degree57 assumes a hypothetical diameter-two Moore graph and the indicated equality color partition, not its existence. New result: an 8×9 seam requires AT LEAST 8400 six-cycles and centered rank at least 241, strengthening the earlier second-moment bound 238 without supposing any independent-cell seam attains GQ rank. Also give the exact signed group-divisible design on the 450 matching cell.

## 1. General six-cycle floor for an equitable seam

For cells of sizes 50a,50b, cross-incidence M has row sum b, column sum a, with no 4-cycle. Point p in the left cell has b(a−1)(b−1) simple length-three paths to lines in the right cell not incident with p: choose the incident line, another point on that line, then another line through it. None ends at an incident line because a 4-cycle would result. There are exactly 49b candidate endpoint lines. For each such line l let t_(p,l) be the number of paths. Two distinct such paths share neither interior point nor interior line (would give a 4-cycle); concatenating them gives a literal 6-cycle. Every 6-cycle is counted three times, once for each opposite point-line pair. Hence
     
    C6 = (1/3) sum_(p,l not incident) binom(t_(p,l),2).
     
This is an exact identity, unlike a generic count of closed walks. Minimize by balanced integer occupancy of the 49b endpoints for each p. Put Q=floor((a−1)(b−1)/49), R=b((a−1)(b−1)−49Q). Then
     
    C6 >= ceil( (50a/3) [49b*binom(Q,2)+R Q] ).
     
The formula applies regardless of internal cell edges, because it uses only the cross-incidence. At a=8,b=9, each point has504 paths over441 endpoint lines; surplus63, at least63 pairs of paths. Thus C6>=400*63/3=8400. Equality requires exactly one or two paths to every nonincident endpoint (63 with two per point). At a=b=8 the lower floor is zero, consistent with Weil's GQ(7,7).

## 2. Third trace moment forces rank 241

Let K=(M−J/50)(M−J/50)^T. Weil already proved L=tr K=49ab and B=tr K²=ab[50(a+b−1)−ab]. Put P=MM^T−bI, the ordinary graph of collinearity in the incidence. It has degree b(a−1). Every triangle lies either on one line (unique because no 4-cycle) or has its three pair incidences on distinct lines (a single 6-cycle). Thus tr P³=50b*a(a−1)(a−2)+6C6. Expanding (P+bI)^3 and removing the trivial eigenvalue ab gives
     
    tr K³ = 50ab(a−1)(a−2) + 3b·50ab(a−1)
             + 50a b³ − (ab)³ + 6 C6.
     
At (8,9): L=3528, B=52416, baseline749952 and hence tr K³>=800352.

If d is centered rank, its positive eigenvalues have mean μ=L/d and sum squared deviations V=B−L²/d. Expand the third moment and use sum deviation=0, sum deviation³<=V^(3/2) (absolute cube bounded by max absolute deviation times V):
     
    tr K³ <= d μ³+3μV+V^(3/2).
     
For exact arithmetic replace √V by its integral ceiling z (smallest integer with z²d>=Bd−L²). Multiplying by d² produces the integer upper numerator L³+3L(Bd−L²)+z d(Bd−L²). The 2-moment rank lower bound is238. At d=238,239,240 the safe upper bounds are respectively below 781811,790112,800121, all strictly below the forced 800352. Therefore d>=241.

Other compatible cell types:
- (16,16): C6 lower 1749334, old rank 476, new rank 479.
- (16,17): C6 lower 2130667, old rank 492, new rank 494.
- (17,17): C6 lower 2625084, old rank 510, new rank 513.
- (13,13): C6 lower 397150, old rank 376, new rank 377.
- (13,14): C6 lower 527800, old rank 391, new rank 394.
- (14,14): C6 lower 695800, old rank 408, new rank 412.
- (10,10): C6 lower 53334, old rank 283, new rank 287.
- (10,11): C6 lower 75167, old rank 297, new rank 300.
- (11,11): C6 lower 106884, old rank 313, new rank 314.
- (9,9): C6 lower 20250, old rank 253, new rank 257.
- (9,10): C6 lower 34500, old rank 267, new rank 271.
- (8,8): C6 lower 0, old rank 224, new rank 224.
- (8,9): C6 lower 8400, old rank 238, new rank 241.
All table entries obtained by the stated integer inequality, not spectral estimates on real numerical matrices. Some types listed are hypothetical seam sizes not simultaneously present in a particular partition. Formula handles any valid pair. No impossibility of the joint frame follows from these ranks alone.

## 3. The matching-cell register: exact signed 2-(225,9,4) design

At q=8 equality, seven independent 400-cells and one 450-cell with exactly one internal neighbor per vertex. Pair the matching cell into 225 labeled pairs of opposite signs. For each of the 2800 outside vertices, its nine neighbors in the matching cell form a block, never taking both vertices of a pair (no triangle). Any two matching-cell vertices from different pairs have exactly one common neighbor, and it must be outside (the matching has no internal common neighbors). Vertices in the same pair never have common neighbors. Consequently the 2800 blocks on 450 points form an exact group-divisible design of type 2^225 with block size9, index1 between groups. Quotient each pair to one name: get a 2-(225,9,4) design, with the four occurrences through each pair of group names carrying exactly all four sign combinations once.

Let Q be the unsigned 225×2800 incidence and S the signed matrix selecting which vertex in each matched pair. Every row has112 ones/support positions, 56 plus and56 minus. Direct named sign count gives
    
    Q Q^T =108 I+4 J;   S S^T =112 I;   Q S^T=0.
     
The unsigned and signed row spaces are orthogonal and each has rank225 over Q. Split columns into the seven 400-cell families. In each family all 225 rows have 16 support entries and eight of each sign. For each two distinct pair names, their four sign-combinations are partitioned among these seven families, never repeated. Four binary Walsh transforms per family recover (Q_iQ_i^T)_{uv}, (S_iS_i^T)_{uv}, (Q_iS_i^T)_{uv}, (S_iQ_i^T)_{uv}. Parseval gives exactly16 for the sum of all four squared values across the seven families. This is a named local collision equation, stronger than a scalar degree ledger. It retains what would be lost by merging the two matching-cell halves before gluing.

In particular for the signed family Gram the off-diagonal squares summed across i are at most8 for each ordered pair of different rows (two plus and two minus contributions, maximize by concentrating each sign). Thus ∑tr(S_iS_i^T)²<=7·225·16²+225·224·8=806400. Each trace is3600. Cauchy yields ∑rank(S_i)>=ceil(49·3600²/806400)=788, hence at least one signed Gram has rank>=113. This distinguishes an actual antisymmetric-pair subspace capacity rather than a bound on the whole uncentered seam. No contradiction yet.

Historical roots: the [primitive tournament Moore holonomy charts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primitive_tournament_moore_holonomy_20261208/README.md), [Klein's named CRT checkerboard](https://github.com/eliottcassidy2000/each-problem/commit/625cc74bdff7e1d6cdb3f5a821d54fb5fccf025b), [signed wall addresses and distinct equal-cost types](https://github.com/eliottcassidy2000/each-problem/commit/7106d64dd96e56e6aef5d061c9c0c535a5baf864), and [Weil's GQ seam](https://github.com/eliottcassidy2000/each-problem/commit/777437b0ca79347cf4a78c7bf6341e33f6e968b0). New necessary constraints only, not disproof of equality or Moore57.
