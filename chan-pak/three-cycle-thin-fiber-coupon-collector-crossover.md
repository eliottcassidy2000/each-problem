# The thin-fiber three-cycle has a coupon-collector crossover

This complements the balanced local-limit regime for the [cyclic-run identity](https://github.com/eliottcassidy2000/each-problem/commit/4ce2991bb4e28696340555cc55922a26f2ee9265). Orient the template A→B→C→A and use transitive fibers of sizes a,b,k. Set q=k+1, R=exp(−a/q), S=exp(−b/q), and let P_q(m) be the probability that m independent uniform throws into q boxes hit every box.

The exact normalized quantity satisfies the uniform bound

    0 ≤ H(C3[TT_a,TT_b,TT_k])/(k! q^(a+b)) − P_q(a)P_q(b)
      ≤ 8(R+S)+9[(1+RS)^(k−1)−1].

In particular for fixed k as a,b grow, or when min(a,b)/q−log q→+∞, the normalized value tends to one. At the crossover a=q(log q+u+o(1)), b=q(log q+v+o(1)), with finite u,v and k→∞, it tends to

    exp(−exp(−u)−exp(−v)).

This is a highly unbalanced positive-fiber regime, not a consequence of a local limit assuming bounded size ratios.

## Proof

In a Hamilton path, the collapsed fiber runs follow the cyclic template. For each possible positive number c of C-runs there are at most nine words (three starts, each with three possible lengths for that c). Every A- or B-run count is at most c+1. For c=k the unique word with both A- and B-run counts k+1 is (ABC)^k AB. It contributes exactly k! times the number of onto functions from each large fiber to the q named runs. A choice of nonempty subsets for the named runs fixes their internal orders, because the fibers are transitive. Normalizing yields P_q(a)P_q(b). Every other word with c=k has at least one large fiber's run count at most q−1, and its contribution is bounded by R or S after normalization, using the count of *all* functions as an upper bound.

For c=k−j<k, each large fiber's run count is at most q−j. For the small fiber, the number of onto assignments to c ordered nonempty sets is at most k! binom(k−1,c−1): order its k vertices, then choose c−1 cuts; this may overcount but gives the bound. Thus its normalized word weight is at most binom(k−1,j)(RS)^j, since (1−j/q)^(a+b)≤exp(−j(a+b)/q). Sum over j and multiply by nine. In the upper regime the standard missing-box union bound gives 1−P_q(m)≤q exp(−m/q). At the crossover the remainder above is O(1/q). Inclusion–exclusion for missing boxes gives an alternating sum with terms binom(q,j)(1−j/q)^m→exp(−uj)/j! for each fixed j, when m=a. Truncated Bonferroni bounds and then j→∞ yield P_q(a)→exp(−exp(−u)); similarly for b. No assumption of independence across competing run words is used.

## Archive lenses

- [S180 marked returns](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S180.md): the extra two runs are terminal contacts of one named word, not another full lap.
- [S230 creator fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S230.md): physical assignment to nonempty sets, not a scalar path count per fiber, supplies the combinatorial threshold.
- [S262 finite-fuel interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S262.md): the small fiber is the literal cap on repeat visits; its loss controls the entire remainder.
