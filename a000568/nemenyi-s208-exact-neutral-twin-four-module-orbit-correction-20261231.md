# S208: exact physical-versus-orbit neutral correction by marked module contraction

Source [opus S208](https://github.com/eliottcassidy2000/math/commit/c27d027afc55e947201c5ef90c16dd09fd674b74) asks for the missing degeneracy in the ordinary, not converse-merged, single-arc metagraph. Its raw neutral witness count and true marked-dart count must be distinguished. Let D be the total marked dart class count, E the simple nonloop edge count, F the twin fixed darts, C the complex-neutral darts, P the parallel nonloop surplus. Then D-2E=F+C+2P as in [S194 and the earlier transfers](https://github.com/eliottcassidy2000/each-problem/commit/39dd4dd835198652ba7a4fa149fc75270b2571ec). The earlier [raw witness partition sum](https://github.com/eliottcassidy2000/each-problem/commit/cece78d9301141cd17836b3cba84cd7001d8a99c) counts physical neutral arcs W, not F+C. We now give exact all-order correction for twins and for the entire leading four-site complex carrier.

## I. A marked permutation-cycle indexing function

For N>=0 and positive i define
    R_i(N) = sum_(lambda partition N, all parts odd) i m_i(lambda) 2^o(lambda)/z_lambda,
where z=product_j j^m_j m_j!, o=sum_a floor(lambda_a/2)+sum_(a<b) gcd(lambda_a,lambda_b). Set it zero for N<0 or i>N. This is the groupoid-weighted sum over tournaments U, automorphisms g, and a marked vertex belonging to an i-cycle of g; each labelled tuple has weight 1/N!. Indeed for a permutation of odd cycle type there are 2^o fixed tournaments (orientation signs consistent on all edge-slot cycles) and i m_i choices of marked vertex. Any permutation preserving a tournament has odd order, since an involution cannot preserve the edge between its swapped vertices.

For any isomorphism-invariant finite family M(T) of marked physical objects in each tournament T, write W_M(n)=sum over ordinary classes |M(T)|, C_M(n)=sum over classes number of Aut(T)-orbits of M(T). Burnside gives C_M=the averaged count of fixed marks; the average count of ALL marks is W_M. The difference is the averaged count of nonfixed marks (cycles of length>1 in the induced action). This is a weighted groupoid count, not a count of raw isomorphism witnesses.

## II. Module contraction gives the exact twin correction

A twin edge has endpoints seeing all other sites identically. The twin relation graph has degree at most two: at a vertex there cannot be two twin neighbors both incoming, or both outgoing, because the two twin comparisons force opposite orientations between them. In any twin chain arrows therefore consistently orient a linear path, whose induced tournament is transitive (propagate an arc to subsequent vertices using the twin equality). A cycle is impossible. All vertices of a component see every exterior site identically. An automorphism maps such chains as linearly ordered sets and fixes every vertex if it stabilizes the chain. Consequently in any permutation cycle of twin edges, the actual edges are pairwise vertex-disjoint: an iterate that returns to the same chain fixes the edge.

If a marked twin edge has orbit length i under a chosen automorphism g, contract the i disjoint two-site modules in that very orbit to i distinct vertices. Each module is a copy of the rigid two-site tournament. The resulting tournament on n-i vertices has an automorphism with a distinguished vertex on an i-cycle. Conversely expand exactly that cycle's vertices by directed edges, which gives a unique lift because the internal two-site orientation has no nontrivial automorphism. The marked tuple contraction and expansion commute with isomorphism and preserve their stabilizers, so their groupoid weights agree. No assumption that the other twin pairs are disjoint is needed. This counts precisely W_Tw(i), the contribution of all marks of g-cycle length i to the averaged physical twin count.

Therefore the all-order exact formula is
    F(n)=R_1(n-1),
    W_Tw(n)=sum_(i odd>=1) R_i(n-i),
    W_Tw(n)-F(n)=sum_(i odd>=3) R_i(n-i).
The sums are finite, i<=n/2. This replaces the physical-vs-orbit correction by literal cycle-index evaluations and proves its onset at n=6 (two units of correction). In particular the twin contribution to raw neutral witnesses is NOT always equal to the rooted Burnside formula.

Leading asymptotic, writing A_n=2^binom(n,2)/n!:
    W_Tw(n)-F(n) ~ 2^[binom(n,2)-5n+16]/(n-6)!
                       = A_n (n)_6 2^(-5n+16).
Here (n)_6 is the falling factorial. The leading term is i=3 and lambda=(3,1^(n-6)) on N=n-3. Its factor i m_i cancels the cycle length in z. For completeness, dominance follows from the ordinary odd-cycle Burnside estimates: permutations moving r vertices have edge-orbit deficit >=r(N-1)/3; for fixed r=5,6 the cross constraints alone give >=4(N-r). Hence among nonidentity permutations the single-3-cycle term dominates exponentially (also with polynomially bounded cycle mark weights). For i=5 use the necessary nonidentity term on N=n-5, bounded by N A_N O(N^3 2^(-2N)). For i=7,9 use R_i(N)<=N V_N<=O(N A_N), exponentially negligible relative to the displayed leading term. For i>=11 use A_(n-i)/A_n=(n)_i 2^(-i(2n-i-1)/2) <=(n 2^(-(n-1)/2))^i and sum the geometric tail. These bounds hold uniformly since V_N/A_N is bounded over all N by the same Burnside estimates (finite small N absorbed).

## III. Entire leading four-site complex carrier has an exact count, not just an asymptotic

By the [even-cycle witness classification](https://github.com/eliottcassidy2000/each-problem/commit/c192abc347073178da5c28fdeb48955367838a7e), a pure four-cycle witness for a complex-neutral edge has e antipodal in that cycle, and the four sites are a module: they see every fixed outside vertex alike. On the four sites, consecutive cycle edges are coherently oriented, forming a directed Hamilton cycle. The diagonal pair's bits have four orientations, all equivalent under rotation; the resulting strong board B_4 has scores (1,1,2,2), trivial automorphism group and exactly two complex-neutral arcs, its antipodal diagonals. Indeed it has just one Hamilton cycle (test the six cyclic orders fixing one label, or note an alternative order would require at least one reverse cycle edge). Rotating that cycle in the two directions realizes the individual diagonal flips. Conversely any copy of B_4 as a module gives those two physical neutral arcs by acting only inside the module.

Two different strongly connected modules of the same size cannot overlap: if modules A,B overlap without containment, the cut between A\B and A∩B must point uniformly one way, by the module conditions applied to A\B, A∩B and B\A. To see uniformity, a vertex of B\A sees all of A alike; a vertex of A\B sees all of B alike; their common cross-arc pins the orientation between all three parts. Thus A would not be strong. So the B_4 copies are disjoint, and a marked diagonal has a unique four-site carrier. Aut(T) permutes these modules, preserving each of the two distinct internal marked arc positions since B_4 is rigid.

Repeat the marked-cycle contraction from II with the rigid four-site module, retaining one of the two internal diagonal marks. Contracting a cycle of length i now loses 3i vertices rather than i. Let C4 count neutral marked-dart classes admitting a pure four-cycle witness, and W4 count the corresponding physical arcs over ordinary classes. EXACTLY
    C4(n)=2 R_1(n-3),
    W4(n)=2 sum_(i odd>=1) R_i(n-3i),
    W4(n)-C4(n)=2 sum_(i odd>=3) R_i(n-3i).
This is an exact leading carrier of all complex-neutral darts, not all complex-neutral mechanisms. In particular its physical-vs-orbit discrepancy starts at n=12, exactly 4 (cyclically permuted three B_4 modules). Compare the twin onset at 6. For n=4,5,6,7, C4=2,4,8,24 while total complex-neutral C=2,4,10,28; already at n6 the alternative witness mechanism is necessary. The previously obtained asymptotic C4~A_n(n)_4 2^(-3n+7) now has an exact all-order rooted formula. No claim that all complex-neutral physical correction starts at 12; other witness types remain to be priced.

## IV. Exact replay

Rows n, F, physical twins, C, physical complex, C4:
|n|F|W_Tw|C|W_C|C4|
|--:|--:|--:|--:|--:|--:|
|2|1|1|0|0|0|
|3|2|2|0|0|0|
|4|4|4|2|2|2|
|5|12|12|4|4|4|
|6|48|50|10|10|8|
|7|296|300|28|28|24|

For n8..13 the twin correction alone is 8,32,132,728,6992,115728. Computed exact integer cycle-index table through n20; the full class/arc replay through n7 independently recovered each table entry above (all 2,131,018 labelled boards, n2..7, counting one representative per relabeling orbit). The n4..7 module census tested every four-subset in the representative and compared the permutation orbit of its marked subset.

Replay algorithm: list all partitions of N into odd parts; compute N!/(product_i i^m_i m_i!) as integer and multiply by i m_i 2^o, sum, then divide by N! (exact). Independently list all labeled tournament masks n<=7; if mask unclassified, apply every vertex permutation to mark its isomorphism orbit, saving the stabilizer of the representative. For each representative partition edge slots by stabilizer orbits. Compare its single-flipped mask's class to the original and test same exterior orientation of the endpoints. Sum orbit counts and orbit sizes separately for twins and complex. For C4 scan four-subsets with identical exterior contact on each outside vertex and internal sorted scores 1,1,2,2, then take stabilizer orbits of these subsets and count two marks in each. This gives the independent actual class counts, without using the partition formulas to identify classes.

## Three archive lenses
- [Modular tournament path-cover basis](https://github.com/eliottcassidy2000/math/commit/6fc30ed980a70c6d6f9c403b1f097c3db14cdf58) retains actual ordered paths before mixing vacancies; here retain the actual automorphism orbit of modules before contracting.
- [Duad cycle index and marked perspectives](https://github.com/eliottcassidy2000/math/commit/3b6cdf227e4fcac4dcbdcec95c56513122f0fdfc) supplies a contrasting half-order involution chart; the present ordinary automorphism cycles are odd and compress by i or 3i, not a global halving.
- [Paley twin-module gap operator](https://github.com/eliottcassidy2000/math/commit/ddbdc0be785491a969952d5a4b1bac8e682fa8e5) shows what a physical motif substitution can preserve or split. Here its symmetry correction is exactly a distinguished permutation cycle.

The ordinary one-arc quotient conventions matter. Does not give all S or P, or prove Chan-Pak.
