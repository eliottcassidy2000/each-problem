# Opus March S35c7 transfer: singular transfer matrix at order six, infinite ordinal family

2026-12-24 · pass 374/5,413 · index 110/raw111. [Pinned S35c7](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0) corrects the missing orientation factor and order parity discovered in the preceding source. It conjectures nonsingularity of the full transfer matrix beyond n=5 and asks about self-converse constraints. We resolve general nonsingularity negatively, including odd orders, and classify all classes through 8.

## Convention

Use exactly the archived transfer matrix, extended on the diagonal by position parity: for a,b (possibly equal), U=V minus {a,b}, let
    M_ab = sum_{L subset U} (−1)^|L| E_a(L∪{a}) B_b((U minus L)∪{b}),
where E_a and B_b count Hamilton paths ending or beginning at the specified vertex. In the a=b case this concatenates two paths at a and counts the alternating position character from zero-based positions. In the a≠b case the cut is not an edge condition. This is not the joint Hamilton endpoint matrix.

## Explicit first counterexample

Vertices 0,1,2 form a directed triangle with arcs 1→0, 2→1, 0→2. Vertices 3,4,5 form the directed triangle 4→3, 5→4, 3→5. Across shores, 0→5, 1→4, 2→3 form the only three arcs from the first shore to the second; the other six point in reverse. Equivalently, for i<j lexicographic edge-bit indexing and bit 1 for i→j, the bit mask is 8850.

The literal matrix is
    [−3, 3, 3, 3, 3, 3]
    [ 3,−3, 3, 3, 3, 3]
    [ 3, 3,−3, 3, 3, 3]
    [ 3, 3, 3, 3, 3, 3]
    [ 3, 3, 3, 3, 3, 3]
    [ 3, 3, 3, 3, 3, 3].

Thus M=3J_6−6 diag(1,1,1,0,0,0), and its kernel consists exactly of vectors supported on the last triple with zero sum. The leading 4×4 principal minor has determinant −648. This is a *strongly connected* tournament since each shore is strongly connected and there are arcs in both directions across the pair. The involution (0 5)(1 4)(2 3) is an anti-automorphism, so the tournament is also self-converse. The archived claim that self-converse tournaments have no off-diagonal M entries is false, even within strong tournaments. Indeed the transitive triangle already refutes the unrestricted claim (its off-diagonal adjacent entries are nonzero). At odd n, a self-converse relabeling negates the off-diagonal matrix; it need not fix every named entry.

For exact verification of the displayed matrix compute E_i(X), B_i(X) on all subsets via their final/first vertex recurrences, with singleton values 1; take the signed subset sum above. The matrix can also be replayed by permuting each split's two vertex lists. It has rank four over Q; no numerical tolerance involved.

## Exhaustive isomorphism census

For n=1,…,8 generate all classes inductively: from each representative at n−1 add a vertex with each of the 2^(n−1) incident arc patterns. Canonicalize by sorting vertices by outdegree, then take the minimum adjacency bit mask over all permutations within each equal-score group. This is a complete isomorphism invariant for the literal labeled board: an isomorphism must preserve scores, and every compatible relabeling is tested. Deleting an arbitrary vertex of any tournament proves the extension enumeration complete by induction. The number of permutations attaining the minimum is its automorphism order. Test strong connectivity in both directions from vertex zero and compute integer determinants by fraction-free Bareiss elimination with row swaps.

| n | All classes | Singular classes | Strong singular | Nullity of singular |
|---|---:|---:|---:|---:|
| 1 | 1 | 0 | 0 | — |
| 2 | 1 | 0 | 0 | — |
| 3 | 2 | 0 | 0 | — |
| 4 | 4 | 0 | 0 | — |
| 5 | 12 | 0 | 0 | — |
| 6 | 56 | 1 | 1 | 2 |
| 7 | 456 | 2 | 0 | 2 |
| 8 | 6880 | 3 | 0 | 2 |

At n=6 an independent labeled enumeration of all 32,768 boards returns exactly 240 singular labeled boards (=6!/3). At n=7 and 8 the singular classes are precisely the ordinal source/sink paddings below; their automorphism order is 3. To reproduce exact ranks, use the following sorted-score canonical masks and the determinant of the submatrix retaining one representative per duplicate-row class (indices zero-based). Nullity at least two follows from the triple of identical rows; the listed nonzero minors certify equality.

| n | Mask | Retained indices | Determinant |
|---|---:|---|---:|
|6|8850|0,1,2,3|−648|
|7|566400|0,1,2,3,4|−24300|
|7|67858|0,1,2,3,6|−43740|
|8|72499200|0,1,2,3,4,5|2405700|
|8|8685824|0,1,2,3,4,7|1968300|
|8|533010|0,1,2,3,6,7|3280500|

Hence the first singular order is exactly six, and the odd-order counterexample starts at seven. No unrestricted classification beyond eight follows. Among strong extensions of the six-site founder by one, two, or three new individually fixed vertices, requiring each new vertex to orient uniformly to each of the two original triples, the 2,18,340 strong attachment patterns respectively were all nonsingular. This is only that constrained extension experiment (testing arbitrary arcs among the added vertices), not a census of all strong order-nine tournaments.

## Infinite singular family by ordinal padding

Let T be the six-site board. Append a new universal sink z. For old distinct a,b the subset term contributing to M_ab must place z on the right (the left path must end at a, so a sink cannot occur there). Every right path ends at z, and dropping it reduces to the old right path, leaving its sign untouched. Thus the old principal block of M remains M(T). Old diagonal positions likewise stay unchanged. Prepending a universal source instead places it on the left for old a,b and flips the sign, so the old principal block becomes −M(T); old diagonal position parity also flips.

There is an order-three automorphism cycling the original two triangles compatibly with the matching; it fixes added universal sources or sinks. In particular all new rows have equal entries on the last original triple. So a kernel vector supported on that triple with coordinate sum zero still annihilates all old and new rows. Repeated singleton padding preserves this 2-dimensional integral kernel. For every n≥6 there are n−5 distinct ordinal-padded classes, obtained by placing 0,…,n−6 singletons before T and the remainder after. They are distinguished by the unique nontrivial SCC's position, and each isomorphism class has exactly n!/3 labeled realizations. This gives at least (n−5)n!/3 singular labeled tournaments at each n≥6. The lower bound is sharp through order 8; these are not strong at n>6.

## A separate exact row-sum correction

The [corrected signed-cut coefficient law](https://github.com/eliottcassidy2000/each-problem/commit/f50996aa3c5ad913e91a9a6087e5d29480af9d25) also sharpens the archived row-cancellation claim. For odd n only one odd block may occur, M's coefficient is proportional to v w^T+w v^T, v the alternating vector on the two odd-block endpoints and w the free-even endpoint weight (its total is m−1). The row-sum coefficient is (m−1) times v: the marked vertex must be an endpoint of the odd block, not merely touch any selected path. At even n the all-even sector has nonzero row sum on singleton atoms too, and two-odd blocks cancel. Thus the claimed no-touch cancellation is specifically the odd-order phenomenon.

## Cross-index

* [Connected bicolored bipartite enumeration](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80) motivates using an explicit two-shore matching rather than an unlabeled degree profile.
* [Flip-rank criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76) uses a different boundary matrix; the present rank defect is explicitly a primitive named difference subspace.
* [Separate Lucas and Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguish stable cores from additional rungs; ordinal padding transports the exact kernel instead of just the determinant.
* The peer's [H3 anti-aligned return-matching cards](https://github.com/eliottcassidy2000/each-problem/commit/88403f743ce97f3ebf1eafbd101082dba1500331) are another instance of two shores with a physically marked matching. This six-site transfer kernel is not a homology assertion.

Open direction: can a second strong singular family be produced without source/sink padding, and is the six-site founder the only irreducible singular core? The finite census does not settle this.