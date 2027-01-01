# Sharp all-order first-path-homology deck bound: odd and even carousel donors

Actual archive [kind-pasteur S43](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-099-from-kind-pasteur-2026-03-08-kind-pasteur-s43-34-cases-of.md) states an unconditional deletion sum <=3. Later [THM-102](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-102-beta2-proof-status.md) explicitly corrects this to the hypothesis b1(T)=0; the conditional bound is not being proved here. Use the [integral triangle-component result](https://github.com/eliottcassidy2000/each-problem/commit/077196cebd6f4fff2bd81f1080ef8055efec50ab): H1 of a tournament is Z or zero, and a nonzero group is equivalent to a component of cyclic triangles joined by shared directed arcs all of whose triangles are free of an external uniform dominator. Such a component spans the whole board.

## Theorem (simultaneous score-sharp H1 deck maximum)

For a tournament T of order N over the integers (and equally over any field), define h_k(T)=number of k-subsets U with H1(T[U]) nonzero, k>=1. Let d_v be its scores. Then
 h_k(T) <= binom(N,k)-sum_v binom(d_v,k-1).
Indeed the sum on the right counts cards having a source: choose its unique source v and k-1 other sites in its outshore (also valid at k=1). A tournament with a source has zero H1, since every cyclic triangle has a uniform external dominator. The sum is minimized at balanced degrees, by the discrete convexity of binom(d,k-1) (successive difference binom(d,k-2) for k>=2; for k=1 constant).

Consequently at odd N=2m+1 and even N=2m, respectively,
 h_k(T) <= binom(2m+1,k)-(2m+1)binom(m,k-1),
 h_k(T) <= binom(2m,k)-m[binom(m,k-1)+binom(m-1,k-1)].
These are EXACT maxima simultaneously for every k. The odd extremizer is the usual carousel C_(2m+1), arc i->j iff 1<=j-i mod(2m+1)<=m. The even extremizer is any one-vertex deletion of it; m scores equal m, m equal m-1. Both are locally transitive (every inshore and outshore is transitive), and so is every induced card. Thus no directed triangle has a uniform external dominator; whenever a card has a triangle, the triangle is free and all triangles in its adjacency component are free, yielding H1=Z. A card with no triangle is transitive and has exactly one source. Conversely a source cannot coexist with a triangle in a locally transitive tournament. Hence the source-card bound is equality on every locally transitive tournament, and the balanced carousels saturate the numerical maxima.

Equivalent generating polynomial for any locally transitive T:
 sum_{k>=1} h_k(T)z^k=(1+z)^N-1-z sum_v(1+z)^{d_v}.
No parity-independent scalar approximation is needed; the even and odd degree registers differ exactly.

## Exact marked gap description and deletion resilience

For a nonempty subset U of C_(2m+1) its cyclic consecutive gaps (single vertex gap 2m+1) sum to 2m+1. If each gap <=m, the consecutive arcs give a directed Hamilton cycle (the gap constraint already excludes sizes 1 and 2), so H1 is nonzero by local transitivity. Otherwise the unique gap >=m+1 leaves all vertices in the complementary cyclic interval of length <=m, so the card is transitive. Its first vertex after the long gap is a unique label. Pick that vertex and any other k-1 sites among the next m: exactly (2m+1)binom(m,k-1) bad cards. This is a literal named certificate, not a circular gap statistic averaged over phases.

For odd N=2m+1, all deletions of at most m-1 vertices preserve H1=Z; deleting m consecutive sites makes a transitive card, so the threshold is sharp. For even N=2m>=4 take C_(2m+1) with one fixed deletion. All further deletions of at most m-2 preserve H1 when this is nonnegative and the board is nontrivial; delete the other m-1 in a consecutive block containing the first fixed deleted vertex to get a transitive card. No tournament can improve the uniform resilience: some vertex has outdegree <=floor((N-1)/2); deleting its entire outshore leaves a sink, which kills H1. Thus the maximum possible number of arbitrary deletions tolerated is floor((N-1)/2)-1 (for N>=3), attained by these two explicit donors with the stated size qualifications.

In particular every odd carousel N>=5 and every even donor N>=6 has sum_v b1(T-v)=N, the largest possible value, giving an all-height counterexample to the unconditional S43 broadcast, not to its later b1=0 version. Its marked support description is complementary to the peers' odd/even Hamilton support and mixed-derivative onset, which depend on named endpoints rather than only cardinalities. No H2 vanishing or Chan–Pak conclusion follows.

## Exact replay
Enumerated all 43,681 nonempty supports in the odd carousels of orders 3,5,7,9,11,13,15. Independently tested strong connectivity by forward and reverse reachability; for supports of size at least 3 it agrees exactly with the gap criterion and hence the H1 characterization. Counts by support size agree with the stated binomial formula. This is an algebraic all-order proof, not an extrapolation from enumeration.
