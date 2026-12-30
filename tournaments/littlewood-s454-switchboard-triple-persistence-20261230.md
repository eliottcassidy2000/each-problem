# S454 switchboards: exact cyclic persistence and random-wall variance

2026-12-30. Source [HYP-1932](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1932-tournament-analysis-switchboard.md) and [S454 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/tournament-analysis-switchboard-s454.md). The following is a theorem for an exact monotone single-crossing subfamily of geometric analyzers, not arbitrary simultaneous or repeating walls.

Start with the transitive orientation i→j for i<j. Flip each edge exactly once, in a specified order r_ij∈{1,…,M}, M=binom(n,2). Let T_k be the state after k flips. For i<j<l write a=r_ij, b=r_il, c=r_jl, and L=min(a,c), R=max(a,c).

### Named cyclic interval, total persistence, and pure rankers
The triple is cyclic in T_k precisely when b≤k<L or R≤k<b. These are disjoint, and at most one is nonempty. This follows directly from the eight possible subsets of the three reversed arcs: only outer edge alone or both inner edges alone give a directed cycle. Thus its persistence duration is
    d(i,j,l)=max(L−b,b−R,0).
Consequently Σ(k=0..M)c₃(T_k)=Σ(i<j<l)d(i,j,l).
In continuous distinct wall time coordinates replace ranks by actual wall times; the analogous Lebesgue integral holds. This is finer than the total number of live edges or the endpoint Hamming diameter.

Every intermediate state is transitive iff every named outer edge rank lies strictly between the two inner ranks. Equivalently every flip swaps two currently adjacent entries in a running total order. Necessity follows because reversing a nonadjacent pair in a transitive order creates a directed triangle with every intermediate vertex. Sufficiency follows by performing an adjacent swap. Thus pure ranker movies are exactly reduced adjacent-swap sequences for reversal of the initial order. No external enumeration theorem is needed for the characterization. An adjacent exchange of two wall ranks can alter the violated-triple count by at most one (it changes relative order only of those two edges, and they lie together in at most one triple). So the number B of triples ever cyclic is a lower bound on the number of adjacent wall swaps necessary to repair a movie to a ranker.

### Random wall order: exact mean, area, and variance
Choose a uniform random permutation of edge walls. Equivalently choose independent U[0,1] wall times then rank them. Each triple's outer edge is extreme with probability 2/3, so E B=(2/3)binom(n,3). Conditional on the wall-order pattern, the three sorted distinct ranks form a uniform three-subset of [M], whose expected consecutive spacing is (M+1)/4 (the four nonnegative empty gaps around three selected sites are exchangeable). Thus expected total discrete persistence is (M+1)binom(n,3)/6; expected continuous persistence is binom(n,3)/6.

The exact variance is
    Var B = (3n+71) binom(n,3) / 360.
Proof: two distinct triples are independent unless they share an edge, since their independent wall-time variables are then disjoint. Conditional on a shared edge's wall value x, the probability the triple is bad is
    f_out(x)=x²+(1−x)²,
    f_in(x)=1/2+x−x²,
depending on the role of that shared edge. Both have mean2/3. Put h=x²−x+1/6; centered probabilities are 2h and −h respectively, and integral h²=1/180. Conditional independence gives shared-edge covariance w w'/180, where w=2 if outer, −1 if inner.

For the shared named edge i<j, let b=j−i−1. There are b outer and n−2−b inner completions. The sum over ordered distinct completion pairs of w w' is (3b−n+2)²−(n−2+3b). Over all edges, Σb=binom(n,3), Σb²=binom(n,3)+2binom(n,4). Hence the sum of this expression is (3/2)(n−3)binom(n,3). Add the individual Bernoulli variances (2/9)binom(n,3) and divide the shared-edge term by180 to obtain the formula. In particular the bad-triple fraction converges in L² to 2/3, variance O(n⁻²). This says random analyzer movies are strongly distinct from pure rankers even though every edge makes the same single flip.

### Exact replay
Enumerate all M! edge permutations at n=3,4,5, read the three ranks for each triple and compute B and persistence using the displayed expression. 6+720+3,628,800=3,629,526 permutations checked. Mean B=2/3,8/3,20/3; variance 2/9,83/90,43/18 respectively; zero-bad movie counts 2,16,768, respectively. All-state transitive movies are exactly the zero-bad cases. These are finite replay checks of a proved all-n law, not an asymptotic estimate from a sample.

### Cross-index
[Three-ballot majority triangle theorem](https://github.com/eliottcassidy2000/each-problem/commit/62f727f72d54da5f040a4d1955d35c036eb7daaf) preserves named star relations before compressing them. [One-root carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) charges backward shore arcs rather than aggregate scores. [The all-length cycle overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) likewise distinguishes shared edges from disjoint pairs; the present overlap covariance is exact for random *wall order*, not a random tournament. The new ranker-versus-analyzer register is the triangle's middle wall, not merely its final orientation.
