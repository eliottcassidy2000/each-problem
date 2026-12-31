# Rooted DRT cross-register and quadratic separation from carousel shores

Weil transfer 869, manifest index101 kind-pasteur S39b, read the actual [session witness lines 67653–67676](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67653-L67676). The archive asks whether a noncirculant doubly regular tournament at order 11 exists. The [independent enumeration by Brendan McKay](https://users.cecs.anu.edu.au/~bdm/data/digraphs.html) lists one class; we give a small hand proof plus an all-order shore obstruction. The archived assertion that Paley uniquely satisfies the skew conference identity among DRTs is incorrect: the identity is equivalent to double regularity, not Paley. It is not a Hamilton-maximizer criterion.

## General rooted matrix theorem

A doubly regular tournament (DRT) at order 4m-1 has outdegree 2m-1 and every pair has m-1 common outneighbors. Choose a root v, put A=N^+(v), B=N^-(v), and k=2m-1. Let U,V be ordinary adjacency matrices within A,B, respectively, and M the k-by-k binary matrix M_ij=1 iff B_j beats A_i. Then both U,V are regular tournaments of order k and M has all row/column sums m-1. Precisely the full DRT constraints are

    UU^T + MM^T = m I+(m-2)J,
    VV^T + M^T M = m I+(m-2)J,
    UM = MV^T.

Here J is the all-ones matrix. To prove regularity of A, common outneighbors of v and a in A are precisely the internal outneighbors of a. By regularity and the DRT count, the converse tournament is also DRT (common inneighbors of two vertices equal their common outneighbors), giving regularity of B. Total scores then imply row/column sums of M. For two A-sites, cross common outneighbors are (J-M)(J-M)^T, whose off-diagonal entries are 1+(MM^T)_ij. The root contributes none; for B-sites the root contributes one and cross common outneighbors are (M^TM)_ij. In each offdiagonal pair the sum therefore equals m-1 exactly when its displayed Gram identity holds. The diagonal entries already agree by the degrees. For cross pair A_i,B_j, root contributes zero and the common outneighbors count is (UM + (J-M)V^T)_ij. Since JV^T=(m-1)J, this gives the third equation. Conversely all counts have now been checked; arbitrary such U,V,M reconstruct a literal DRT with the specified root. This keeps both shore labels and the cross intertwiner, rather than comparing spectra only.

For the skew matrix S=A_adj-A_adj^T on the whole board, double regularity gives SS^T=(4m-1)I-J and S1=0, hence S²=J-(4m-1)I, identically for ALL DRTs. For example the non-Paley order-15 DRTs and their differing Hamilton behavior already appear in the archived character-of-two records. No unique spectral extremizer follows from this identity.

## Order 11: hand classification

Here m=3,k=5. Every regular five-tournament is the carousel (steps +1,+2 modulo 5). Indeed choose v with outneighbors u,w (u→w) and inneighbors s,t (s→t). All scores are two. Vertex w must beat both s,t. Vertex s already beats v,t and loses to u,w. Then t must beat u and u beats s. All arcs forced, giving a unique regular five-board; the cyclic construction proves existence. Thus independent relabeling fixes U=V to the same cyclic chart.

Every row of M is a two-subset. For adjacent row labels i,i+1 the common out count inside U is 1; for difference ±2 it is 0. The first Gram identity gives intersection sizes 0 and 1 respectively. The column version gives the same condition on columns. Because M has row/column degree two, its rows are the five distinct edges of the cycle on B-labels whose edges have difference ±2 (two columns share a row exactly when their distance is two). Label these edges E_j={j,j+2}. Their line graph is itself the step-two cycle. Thus row i corresponds to E_(s+epsilon i) for a cycle isomorphism, where s∈Z/5 and epsilon=±1. No arbitrary row permutations remain. Shift B labels to s=0.

The cross identity or direct common-out counts now reduces to the five pairs A_0,B_j; simultaneous cyclic rotation of A labels and epsilon rotation of B labels carries every pair to one of them. For epsilon=+1 these common-out counts in j=0,1,2,3,4 order are (1,2,3,2,2), so this slope fails. For epsilon=-1 they are (2,2,2,2,2). Hence exactly five marked charts (the five shifts of the negative slope), all isomorphic, and no noncirculant order-11 class. The Paley order-11 board is DRT (or directly check its five quadratic residues), so this is its unique class. This also gives root stabilizer size exactly 5: each within-shore automorphism must be a rotation and the two rotations have their shifts related by the negative slope. A regular five-carousel has only five automorphisms because an automorphism fixing a vertex must preserve and fix its two ordered outneighbors and two ordered inneighbors. Since the Paley board is vertex-transitive by translations, the whole automorphism group has order 55.

Literal independent matrix check: over all 5×5 zero-one M with row/column sums two, 2040 matrices; first Gram condition leaves 120, both leave 10, cross check leaves 5. With bits from 0 to 4, one row list is (5,18,9,20,10); the other four are its cyclic row shifts.

## Every shore of any DRT of order >=15 is quadratically far from the carousel

For distinct i,j in A, write c_ij for common outneighbors *inside A*. By the Gram law |M_i∩M_j|=m-2-c_ij, where M_i is the support of row i. For any three distinct i,j,h, the part of M_i and M_h outside M_j has total size 2(m-1)-|M_i∩M_j|-|M_h∩M_j|, inside a complement of size m. Therefore
    |M_i∩M_h| >= m-2-|M_i∩M_j|-|M_h∩M_j|.
Substituting gives the universal three-row inequality
    c_ij+c_jh+c_ih <= 2(m-2).
This is purely integral, independent of cyclic or prime structure.

Choose ANY labeling of a shore on a cyclic k-chart, k=2m-1, m>=4. In the comparison carousel (steps 1..m-1), adjacent labels have m-2 common outneighbors, and distance two has m-3. Thus its sum on every consecutive cyclic triple is 3m-7, exceeding the allowed 2m-4 by m-3. In particular a DRT of order >=15 has no carousel as any rooted shore, including in-shores by converse.

More quantitatively let Q(U)=sum_i (2 c_(i,i+1)+c_(i,i+2)), with subscripts modulo k. This is the sum of the three-row statistics over all k consecutive triples. The carousel value minus the DRT-shore value is at least k(m-3). Reversing a single arc x→y loses potential common-out incidences through y for pairs containing x, and gains potential incidences through x for pairs containing y. The pair (x,y) itself is unchanged. Each endpoint has total incident pair weight 2+2+1+1=6 in Q, so the absolute net change in Q is <=6 (one set of changes nonpositive and the other nonnegative). Consequently for ANY relabeling the number of edits needed to reach a carousel is at least
    ceil(k(m-3)/6) = ceil(k(k-5)/12).
Thus the usual unlabeled edit distance is also bounded below by this number, asymptotically at least one sixth of all shore arcs. No claim of a matching upper bound; the result is about actual root-neighborhoods of DRTs, not arbitrary regular tournaments.

Checked the three-row inequality directly in Paley root shores for prime orders 7,11,19,23,31,43,47,59,67,71: 19,471 named triples, all pass. This replay is only a check of a general argument.

## Scope and archive connections

This closes the old order-11 classification question by a tiny marked matrix proof. The all-order new obstruction uses the [rooted three-port Gram work](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/hadamard-drt-optimal-integral-three-port-height.md), [labeled Gram collision](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/tournament_labeled_gram_collision_doubly_regular_20261210.md), and [DRT transitive-face exchange](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/doubly-regular-transitive-exchange-connectivity.md). The [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) retains actual cross margins; here double regularity additionally fixes same-shore Gram entries and forces the three-row obstruction. This is distinct from Hamilton extremality, and neither it nor the DRT skew-spectrum equivalence supports the archive's proposed Paley maximization.
