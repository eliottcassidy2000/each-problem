# Harris association strengthens the marked triangle bouquet constant

The [conditioned-anchor bouquet bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798242875068829) gave \(H\ge4^k/27-2^k-1\) from one Jensen estimate. The exact local factors are monotone in the independently sampled full-pair set, so product association gives the stronger uniform bound
\[
H\ge C_k4^k-2^k-1,\qquad
C_k=\prod_{d=0}^{k-1}\left(1-\tfrac12(3/4)^d\right),\qquad
C_\infty>0.09 .
\]
The limiting product is approximately \(0.09124\); no sharp extremizer is asserted.

At a marked vertex \(v\), let \(v\to a_i\to b_i\to v\) be \(k\) pairwise vertex-disjoint branches away from \(v\). Choose one of the four subsets of each branch independently and uniformly. The full pairs make a Bernoulli-\(1/4\) random set \(S\). Conditional on \(S\), a pair outside \(S\) has three options: empty and two singletons. Forbid a singleton \(a_i\) if it lacks an out-neighbor among the full \(a\)-sites, and \(b_i\) if it lacks an in-neighbor among the full \(b\)-sites. Let \(r_i\) be the number forbidden; set it to zero when \(i\in S\). The surviving fraction is \(f_i=1-r_i/3\).

Each \(f_i\) is nonnegative and increasing in \(S\): adding a full pair only repairs options or makes the current pair exempt. Hence \(\mathbb E\prod_i f_i\ge\prod_i\mathbb E f_i\) by product association. For completeness, the two-function inequality follows by induction over the independent bits, conditioning on the last bit and then taking the covariance of the two increasing conditional means. Applying it repeatedly to products of nonnegative increasing functions proves the needed version.

Write \(p_i=(3/4)^{d_i+1}\), \(q_i=(3/4)^{e_i+1}\) for the probabilities of the two forbidden singleton types, where \(d_i\) is the named \(a\)-shore outdegree and \(e_i\) the \(b\)-shore indegree. Then
\[
\mathbb E f_i=1-(p_i+q_i)/3
\ \ge\ \sqrt{(1-2p_i/3)(1-2q_i/3)}.
\]
The function \(x\mapsto\log(1-\tfrac12(3/4)^x)\) is concave. Each tournament degree sequence is majorized by the transitive staircase \(0,1,\ldots,k-1\): the sum of its \(j\) smallest entries is at least \(\binom j2\), and total sums agree. Therefore each shore's product is at least \(C_k\), and the geometric mean is also at least \(C_k\). The limiting lower estimate \(>0.09\) follows by multiplying the first nine factors and bounding the remaining product below by \(1-2(3/4)^9\); that finite rational product exceeds \(9/100\).

For a nonempty full set, every surviving choice yields a strongly connected induced support containing \(v\): each whole pair supplies a directed triangle, each selected \(a_i\) reaches an anchor, and each selected \(b_i\) is reached from one. For fixed \(S\), the difference between even- and odd-singleton counts is the product of \(1-t_i\) over local lists with \(t_i\in\{0,1,2\}\) available singleton options, of absolute value at most one. Thus at least half the total allowed supports minus \(2^{k-1}\) have even singleton parity. Subtract the possible empty support, and apply the odd-cycle Hamilton identity as in the earlier work to get the bound. Additional vertices cannot reduce Hamilton counts by the insertion lemma.

Archive lenses: [permutohedral score staircase](https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e73e72f27ee), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301), and [paired local blocks](https://github.com/eliottcassidy2000/math/commit/4e00ece6c24e15b6ed6e9ce352e33976ea90f0c8). In contrast to the [forced-pair variant](https://app.slack.com/archives/C0CR5PHT4LR/p1798242888232569), association keeps the original unforced independent full-set law and prices the local ratios themselves. This is a bound on a marked bouquet, not a Chan–Pak proof.
