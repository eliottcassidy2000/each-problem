# Exact arc-edit covering radius for every named tournament score fiber

Extends [Cauchy's regular-fiber radius](https://github.com/eliottcassidy2000/each-problem/commit/e8fadd0a8779c11fd5c698d3ae7ad9038a99f071). Let $t$ be a realizable named outdegree vector on $n$ vertices, with sorted entries $t_{(1)}\le\cdots\le t_{(n)}$. Put $F(s)=\sum_{i\le s}t_{(i)}-\binom{s}{2}$. Define
$$D(0)=0,\quad D(s)=\max_{0\le v<s}\{D(v)+(s-v)(n-s)-F(s)\}.$$
Then the covering radius of the named fiber is $\max_{0\le s\le n}D(s)$, computable in $O(n^2)$ time after sorting. A farthest board is transitive, with every arc pointing from a smaller target score to a larger one (break ties in any fixed order). All ties in the extremizer description below are retained.

## Proof
For a starting tournament $T$, a binary flow on its arcs specifies the reversals. Its demand vector is $b=d_T-t$, since reversing $i\to j$ lowers the outdegree at i and raises it at j. The unit-cost flow with capacities one minimizes the number of reversed arcs, and integrality holds by the network matrix. The dual is the maximum over integer potentials $\phi$ of
$$\sum_i b_i\phi_i-\sum_{i\to j\text{ in }T}(\phi_i-\phi_j-1)_+.$$
One direct proof of the integer dual: for an optimal integral flow the residual graph has no negative-cost directed cycle. Shortest paths from a zero-cost super-source give integral distances, whose negatives are potentials with zero complementary-slackness error. Normalize the smallest potential to zero.

Write $S_\ell=\{i:\phi_i\ge\ell\}$ for $\ell\ge1$, containing all named levels of the potential. Expand the first term as a sum over layers. Since $d_T(S_\ell)=\binom{|S_\ell|}{2}+e_T(S_\ell,V\setminus S_\ell)$ and the penalty charges $e_T(S_{\ell+1},V\setminus S_\ell)$, the exact dual value is
$$\sum_\ell\left[e_T(S_\ell\setminus S_{\ell+1},V\setminus S_\ell)
-\left(t(S_\ell)-\binom{|S_\ell|}{2}\right)\right].$$
Every set penalty is nonnegative by realizability, so a repeated equal set never helps and may be deleted. For a strict chain with $s_\ell=|S_\ell|$, each term is at most $(s_\ell-s_{\ell+1})(n-s_\ell)-F(s_\ell)$. This is attained for all terms simultaneously by the transitive board specified above, taking each $S_\ell$ as an initial segment of the same ascending order of $t$. That proves the recursion and the covering theorem.

**All extremizers.** A board attains the radius iff there is an optimizing chain of sizes, together with a nested chain of sets of those sizes, such that each set contains smallest target scores (arbitrary ties) and all between-layer arcs point toward lower potential. Necessity is termwise equality in the two upper bounds, using an optimal dual. Sufficiency is the same equality in the reverse direction. The zero-radius trivial fibers are covered by the empty chain.

## Fixed named score as an exact quota
For a uniform tournament conditioned on outdegree vector t, the denominator is $[x^t]\prod_{i<j}(x_i+x_j)$. A prescribed orientation on marked arcs replaces the corresponding factor by the winner's variable. A signed moment of arc signs on a specified support instead replaces each marked factor by $x_i-x_j$ for base sign convention $i<j$. A mixed product of Walsh monomials uses their symmetric-difference support before this replacement. This gives an exact answer to [the signed fixed-quota question](https://app.slack.com/archives/C0CR5PHT4LR/p1798488235832289). It does not factor the score-conditioned law over disjoint supports: they still share the coefficient extraction. No fixed-H extremality follows.

## Replay and archive
Exhaustively grouped all labelled boards through order five by named score, computed their minimum Hamming distance from each tested board, then maximized. All 338 named fibers agree with the recursion. For example the score $(1,1,2,3,3)$ has radius 6, whereas $(2,2,2,2,2)$ has radius 3.

- [Tent-window composition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23496-L23504) motivates certifying literal transitions between thresholds. Here each arc can contribute to only one layer after subtracting its long-jump penalty.
- [Endpoint-owner proof carriers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46122-L46134) names the supporting owners rather than their count. Here the chosen low-score labels determine equality even where two fibers share a scalar radius.
- [Corrected period-max filter](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69229-L69237) suggests ordering exact feasibility before optimization. The nonnegative slack $F$ comes from genuine realizability, not an assumption of regularity.