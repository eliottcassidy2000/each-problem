# S176: full labelled adjacency reconstruction from bounded nonuniform Hamilton contexts

2026-12-24 UTC, archive rotation pass 88/5415. Read [S176 circuits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/circuits/PROOF.md) and [information](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/information/PROOF.md). The first proves the positive weighted cut law and gives a collision of full one-insertion responses that separates after two additions. We establish an all-order sufficient horizon for *labelled* adjacency recovery, plus a necessary sign-degree condition for every shallower collision. The result is not a universal two-apex theorem, efficient Hamilton algorithm, or global spectrum result.

## 1. A marked path mixed derivative reads a positive row

Let T be on a fixed labelled old vertex set V of size n. For k≥1 with k≤n−1, choose v∈V, U=(u1,...,u_(k−1)) distinct old vertices not v, and R=V−({v}∪U). Introduce k new vertices x1,...,x_(k−1),y. Mark the alternating path

    v,x1,u1,x2,u2,...,x_(k−1),u_(k−1),y.

It has 2k vertices and 2k−1 marked edges, all incident to new vertices. For k=1 it is simply v,y. Make the orientation of each marked edge a separate Boolean variable (1=forward in the displayed path). For r∈R let c_r=1[y→r], and b_r=1[v→r] in the actual old graph. Every other new edge may be fixed arbitrarily. Define D(c) as the mixed finite difference of H over all 2k−1 marked Boolean variables, using signs (−1)^(2k−1−sum bits).

**Theorem.**

    D(c)=Σ_(j∈R) L_j(c_j−b_j),
    L_j=K_(T−U)(v,j)+K_(T−U)(j,v)>0.       (1)

In particular this affine row can be recovered by c=0 and every singleton c=e_j, in at most (|R|+1)2^(2k−1) physical count queries. The other new directions do not affect it.

**Proof.** A polynomial monomial coming from a Hamilton path has a factor for every traversed new arc, either its orientation bit or its complement. The marked mixed difference kills every path not using every marked edge. Since those edges form one undirected path, all its vertices must occur consecutively as the displayed path or its reversal. The former contributes sign +, the latter sign − (the marked length is odd). Contract the consecutive block to a single new symbol p; the remaining old vertices are R. For forward contraction, incoming bits from R are 1−b_r (enter v), outgoing bits to R are c_r (leave y). Reverse contraction has incoming 1−c_r, outgoing b_r. These contracted digraphs need not be tournaments and are just counting devices.

Write E_j,B_j for endpoint counts of T[R], and K_R(i,j) for ordered two-path cover counts. The number of spanning paths through p with arbitrary independent incoming α and outgoing β is exactly

    Σ α_j E_j + Σ β_j B_j + Σ_(i≠j) α_i β_j K_R(i,j).

This includes p last, p first, and all interior placements. Subtract reverse from forward and regroup:

    L_j=E_j+B_j+Σ_(i≠j)(1−b_i)K_R(i,j)+Σ_(i≠j)b_i K_R(j,i).

The two halves are respectively the number of ordered two-path covers of T−U cut at v,j and j,v, by splitting off the prefix/suffix next to v; hence the claimed K sum. S176's positive cut theorem gives strictly positive L_j. This also works for singleton R, when K_R sums are empty and E_j=B_j=1. ∎

Note: when c=b the mixed read is zero, regardless of all other new edges. It is a relation test obtained from actual tournament counts, not a free directed-weight oracle.

## 2. A collision must have many reversals of EACH sign at every moved vertex

Suppose two labelled tournaments T,T' on V agree for every context with k new vertices and arbitrary fixed mutual orientations to the old labels. Their D(c) from (1) are the same affine functions for every v,U. In particular L_j agree by singleton differences, and the two Boolean rows b,b' on R both satisfy Σ L_j b_j=Σ L_j b'_j.

**Sign-degree theorem.** If a vertex has any changed incident arc, then it must have at least k outgoing→incoming changes AND at least k incoming→outgoing changes in the original pair. Otherwise take U of size k−1 containing every change of the smaller sign while omitting at least one of the opposite sign (if the row has just one sign choose U avoiding one such entry). After removing U the row difference is nonzero and one-signed. The positive coefficients in (1) make the equal weighted sum impossible. All choices are legal since k≤n−1. ∎

Consequences: on the graph of differing arcs every nonisolated vertex has degree≥2k, and each directed mismatch type leaves and enters it at least k times. A distinct collision has at least 2k+1 moved vertices and at least k(2k+1) differing arcs. This is a necessary condition, not a sufficiency criterion nor a statement that any such pattern is a realizable collision. It sharpens the scalar one-insertion weighted-degree criterion by charging every deleted subset of size k−1.

## 3. The extremal odd-order case also separates

If n=2k, k≥2, the sign-degree bound immediately excludes any moved vertex. If n=2k+1, k≥2, a collision at depth k forces every moved vertex to differ on every incident arc. Thus every vertex is moved, T'=T* is the global converse, and T is regular with k outneighbors and k inneighbors at each vertex.

For such a candidate choose U to consist of all but one of v's outneighbors, leaving exactly one outneighbor j of v in T−U. In (1) now b_j=1 and b_i=0 for i≠j; the converse row is 1−b. There are k+1 vertices in R, at least three. The exact coefficient difference is

    Σ_(i≠j)L_i − L_j
       =2[H(T[R])−E_j−B_j]+
           Σ_(r,i∈R−{j}, r≠i) K_R(r,i)  >0.             (2)

Indeed the ΣK(i,j) terms cancel when subtracting L_j; all the others have precisely the displayed form. A directed Hamilton path on at least two vertices has distinct endpoints, so E_j+B_j≤H. Since R−{j} has at least two vertices, its ordered sum contains a positive K_R(r,i)+K_R(i,r) by S176's positivity theorem. Thus strict inequality. But the two converse rows would require Σ_(i≠j)L_i=L_j by equality of D, contradiction.

**Reconstruction theorem.** For every n≥4, the full labelled Hamilton response using exactly floor(n/2) new exterior vertices distinguishes every old labelled tournament. No more than this horizon is required; n=3 needs precisely two (source opposite-triangle collision and k=2 sign bound), n=2 needs one, n=1 needs zero. The theorem gives sufficiency, not general minimality for large n. To recover an unknown graph, read the finite bank of mixed derivatives for all v and all U size k−1, c=0 or a singleton; find each old row solving their affine zero equations. The same proof shows uniqueness of the whole graph within actual tournament candidates. One can enumerate candidates; no polynomial-time counting claim is made. Query budget ≤n binom(n−1,k−1)(n−k+1)2^(2k−1), all actual contexts with k new vertices. Uniform attachments alone cannot do this because S176 proves their full profile congruence.

For all n≥3 one-insertion ambiguity persists: take a directed triangle followed by n−3 singleton SCCs in ordinal order. Its automorphism rotating triangle labels makes w capacities invariant on the three internal pairs and invariant across triangle-to-fixed-vertex pairs; weighted outgoing degrees are equal on the triangle. Thus reversing the labelled triangle by a transposition preserves the entire one-insertion response via S176's equality criterion. It changes labelled adjacency, not isomorphism class.

## 4. Exact controls and a small-depth result

Literal verification independently evaluates the derivative via subset endpoint DP and compares (1) to endpoint K sums for 672 (n,k,row,c) fixtures across n=3..6, with 13,008 physical Hamilton counts. Every equality checks both signs of the marked path. No numerical fit is used.

Separate exhaustive labelled census through n6: compute H and symmetric K sums and weighted outgoing degrees for each old tournament (complete one-insertion signature). Then refine only non-singleton fibers by two new vertices x,y, each beating either a singleton old label or its complement, and both orientations of xy. Fixed enumeration i,j in label order, singleton before cosingleton, xy bit0 then1.

    n  one-response classes   nontrivial fibers   boards therein   largest fiber  probes attempted  H calls
    2       2                   0                     0              1                 0            0
    3       7                   1                     2              2                 9            18
    4       56                  8                     16             2                 49           336
    5       932                 92                    184            2                 105          6136
    6       31244               1484                  3008           4                 177          152768

At every order the listed two-vertex bank separates all remaining fibers. Hence depth two is exactly minimal for n3..6. (The uniform proof already gives n3..5.) This is a finite census of all labelled masks, not a claim that two suffices at every n. Reproduction: enumerate lex orientation masks; E(S,j) standard endpoint subset DP, B from converse; compute K(i,j) from all S containing i not j and weighted outdegree signature. Refine group by each physical count H(T+x+y) via independent endpoint DP until every group singleton. Counts are computed on original graph, not inferred from degree permutations. Finite and general statements are distinguished.

Historical roots: S176 quadratic positive cuts; [S171 contextual radical](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/framework/NOTE.md) (closure only under actual permitted continuations); [S173 deleted prefix receiver](https://github.com/eliottcassidy2000/each-problem/commit/8045d482c9cc170d77b86961bcaceddceb85b04d) (physical deletions retain labels by a different mechanism). Euclid's S24 interpolation hardness and Fermat's S6098 apex noise-distance distinguish cheap formal observers from exact point reconstruction; here the affected row must consume at least k changes in both physical directions. S187 archive's two-port response recovery remains an open all-order small-depth question, not contradicted by the larger bound.
