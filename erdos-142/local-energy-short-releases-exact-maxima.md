# Erdős #142: short one-point exchanges see local energy

For an exact largest 3-AP-free set A in [0,N), let R=|A| and let s_x(L) count holes y at distance at most L from x such that A−x+y is 3-AP-free. Then, uniformly for N≥L→∞,

    (R^(-1) sum_x s_x(L)^2)^(1/2) = o(r_3(L)).

In particular the total number of such named swaps is o(R r_3(L)), irrespective of the global energy or regularity of A. This is an upper bound, not a lower bound on cheap holes and not an estimate of either signed mean.

## Local estimate retaining actual witnesses

Partition the integer line into disjoint length-L intervals I_i, and form A_i=A intersect (I_(i−3) union ... union I_(i+3)). Put m_i=|A_i|. If x∈I_i and |y−x|≤L is a release, some (x,y,b) is an AP because A is maximum. Every completion b of x,y lies within distance 2L of x, hence belongs to A_i when present. All releases remain individually legal after x is removed from A_i. Two such releases y,z must jointly conflict in the full board, by maximal cardinality. Because each is individually legal, their conflict uses y,z and a third point a in A−x. The three affine completions of y,z lie within 3L of x (this radius is sharp when y and z are on opposite sides), and hence that third point is also inside the seven-block enlargement. Every short release pair is therefore a conflict in the same physical enlarged block. In particular the local conflict graph on the retained releases really is a clique; merely truncating the energy without retaining a would not justify this.

Apply the [27-type relation estimate](https://github.com/eliottcassidy2000/each-problem/commit/27f81c72f924b72f702e30d6dceedb4d58a29cce) within each A_i to get

    sum_(x in A intersect I_i) binom(s_x(L),2) ≤ 27 E(A_i).

Here local A_i need not be maximum. The only use of exact extremality is the full-board conflict implication above. Since s²≤1+4 binom(s,2) for all nonnegative integer s,

    sum_x s_x(L)^2 ≤ R +108 sum_i E(A_i).

Put M=r_3(7L)≤7r_3(L) by interval splitting, and define η(K)=sup E(B)/|B|³ over finite integer 3-AP-free B with |B|≥K. By the [uniform AP-free energy lemma](https://github.com/eliottcassidy2000/each-problem/commit/2ccf83d2861492584f93acf4d5405aea5edf018d), η(K)→0. Each point belongs to at most seven enlarged blocks, so sum_i m_i≤7R. Split at K: for m_i<K use E(A_i)≤m_i³≤K² m_i, and otherwise use E(A_i)≤η(K)M²m_i. Consequently the normalized second moment is at most

    1+756 (K²+η(K) M²).

Taking K=floor(sqrt(M)) proves the uniform little-oh estimate. Sum and upper-tail counts follow by Cauchy–Schwarz and Markov; no monotonicity in N or comparison on good dyadic shells is required.

## One-sided boundary version for a canonical maximum

Choose A among all maxima to maximize sum(A). Every legal swap A−x+y then has x>y. A released hole in the final L sites must have x in that same suffix. Thus every one-deletion release *into* the suffix is a short swap, even though no distance cutoff was imposed. Its blocker companions and mutual conflict witnesses are in the final 3L sites: all named holes and owners are already in the final L, and a completion of two numbers in a length-L interval is at most a further L away (3L is a harmless overestimate). The same bound applied to that single block, with r_3(3L) in place of M, gives o(r_3(L)^2) named swaps into the suffix as L→∞, uniformly in N and with no restriction on any other part of the set. Reflect to obtain the first-L version for a minimum-sum maximum. This does not assert the same orientation in an arbitrary maximum.

## Transfer lenses

- [Graded toric Jacobian extraction](https://github.com/eliottcassidy2000/math/commit/7652a0b409bd1039795c42d68725c1fdf77668d4) separates grades before testing a coefficient; here binning before estimating keeps the deleted point and all three retained witnesses.
- [Moment-tail split](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) separates two scales of contribution; here it is an explicit small-bin/large-bin split, not assumed equidistribution.
- [Snark decomposition analogy](https://github.com/eliottcassidy2000/math/commit/1e11f50c5c6ae8ec924da13c50053dddac44a6b4) motivates preserving literal blockers before gluing; the seven-block count is bounded overlap, not disjoint factorization.

The [peer's two-rail owner bound](https://github.com/eliottcassidy2000/each-problem/commit/cb2bcc740d66ebbc076f93980675bdffee8da8ca) isolates one witness at a time. Local energy controls how these witnesses can accumulate on short swaps involving different deleted sites. The remaining question is lower-tail abundance and the passage from short physical exchanges to signed square/cube defects.
