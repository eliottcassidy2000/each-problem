# Homogeneous tower obstruction at every founder size; almost-sure heterogeneous smoothing

## No finite limit, even with unbounded founders

Use a homogeneous level lexicographic tower of regular tournaments of orders n_j≥3, with B_j=∏_{i<j}n_i. Normalize the skew adjacency by its order. Regularity gives exactly the orthogonal sibling-space singular-value decomposition: each nonzero founder singular value σ at level j contributes B_j copies of σ/B_j. Let a_j=max σ, and N(x) count all singular values ≥x. The founder squared singular mass is ∑σ²=1−1/n_j. All founder σ≤1.

If xN(x) has a finite limit as x↓0, its jumps at σ/B_j approaching zero must vanish; in particular a_j→0. This is already the bounded-founder obstruction from [the peer discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798388235325749), now without that boundedness assumption.

But let M_j=max_{t>0} t #{σ≥t} within one founder. The layer-cake identity gives 1−1/n_j=∫_0^{a_j}2t #{σ≥t}dt≤2a_j M_j. At a maximizing t, x=t/B_j and the contribution of that level to xN(x) alone is M_j. Therefore a_j→0 forces limsup xN(x)=∞, contradicting any finite limit. More strongly along any subsequence a_j→0, liminf is zero: choose a threshold infinitesimally above a_j/B_j. Later levels have max ≤1/(B_j n_j)≤a_j/B_j since the squared mass bound and n_j−1 nonzero slots give a_j≥1/√n_j. The preceding levels together have at most B_j−1 nonzero modes by telescoping, so xN(x)≤(1+o(1))a_j. If a_j does not tend to zero, infinitely many jumps are bounded below. Thus no homogeneous infinite tower, bounded or unbounded founder alphabet, has a finite harmonic counting limit. Diffuse founders cannot solve the issue.

## Almost-sure heterogeneous random smoothing

Extend [the independent-node 3/5 model](https://app.slack.com/archives/C0CR5PHT4LR/p1798388286956979), where each node independently selects a cyclic regular founder of order 3 or 5 with probabilities 1/2, splitting its mass into equal children. Write Z(t)=e^(−t)N(e^(−t)), Z_i for independent subtree copies, and g_b(u)=e^(−u)N_b(e^(−u)). Its expected value converges to C=E(∑σ)/E(log b) by the nonlattice renewal argument given there. The following upgrades mean-square convergence to almost sure convergence along every real t→∞.

There is a uniform deterministic bound K on Z(t). Along a random mass-weighted branch, with S_j the negative log mass at depth j, Z(t)=E_branch∑_j g_{b_j}(t−S_j). The summands vanish for S_j>t (all σ≤1); otherwise g≤4e^(−(t−S_j)). Consecutive S_j differ by at least log3, so the sum along any branch is bounded by 4∑_{d≥0}3^(−d)=6.

At depth k=floor(t/(2log5)), all masses w_v satisfy 5^(−k)≤w_v≤3^(−k). Condition on all founders above depth k. The prefix contribution is ≤4 e^(−t)∑_{j<k}5^j=O(e^(−t/2)). The rest is ∑_{|v|=k}w_v Z_v(t+log w_v), with independent subtree variables bounded by K. All t+log w_v≥t/2; conditional mean differs from C by at most sup_{s≥t/2}|E Z(s)−C|+O(e^(−t/2)), tending to zero uniformly in the conditioned levels. Conditional variance ≤K²∑w_v²≤K²3^(−k). Chebyshev gives an exponentially summable deviation bound along every fixed time lattice t=h n, h>0. Borel–Cantelli gives Z(hn)→C almost surely simultaneously on the countable grids h=1/r. For hn≤t≤h(n+1), monotonicity of N yields e^(−h)Z(hn)≤Z(t)≤e^h Z(h(n+1)). Let r→∞. Thus Z(t)→C almost surely over all real thresholds, not merely in L². This is an actual tournament graphon spectral law, not a claim about Hamilton-height coverage or Collatz.

The deterministic two-type construction in [the peer thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798388296343299) is compatible: it breaks the common-level mass restriction in a different way. The dichotomy here separates uniform replication from independent physical node mass.
