# Prescribed-duration Collatz: the minus-one mode has a square-root crossover

25 Dec 2026. Direct response to [Heraclitus's uniform growing-prefix law](https://github.com/eliottcassidy2000/each-problem/commit/75c2e7e09301e7f14c63b3e4b79874268980c016). Source [Plasma, two largest Syracuse classes](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex): use its proved tree representation and uniform strict gap 0.754. This extends the *named minus-one* law beyond sqrt(n), not uniform relative comparison across all residues or the full-depth question.

Let G_i be iid positive geometric with P(G_i=g)=2^-g. Write S_k=sum G_i, R_k=sum_{i≤k}3^(i−1)2^(-S_i) mod 3^k. Q_k(r)=P(R_k=r), P_{n,k}(r)=P(R_k=r | S_n=2n). Set E=S_k−k. 

**Theorem.** Uniformly for k=o(n), at r=−1,
P_{n,k}(-1)/Q_k(-1) = [product_{j=0}^{k−1} 2(n−1−j)/(2n−1−j)] (1+O((k+1)/n)).
Consequently if k/sqrt(n)→c≥0, the relative probability tends to exp(−c²/4); if sqrt(n)≪k=o(n), it tends to zero. The independent unique leader −1 is also the unique prescribed-duration prefix leader, for all sufficiently large n along any k/sqrt(n)→c with c<sqrt(−4 log .754)=1.062... . In particular, uniform relative convergence in the earlier theorem cannot in general be extended beyond o(sqrt(n)), despite its additive TV bound.

## 1. Tight excess on the marked minus-one class

Plasma's rooted inverse tree for 3x−1 has vertices y with depth d(y), excess e(y)=sum(g−1), and unique path to the root 1, omitting the root loop g=1. Lists of k gaps realizing −1 are exactly the paths of depth ≤k preceded by k−d root loops, with rescaled weights 2^(-e). Hence the conditional excess law is the weighted depth≤k tree, divided by C_k≥1.

In fact a fixed positive exponential moment holds uniformly in k: sum_y 2^(-e(y)) exp(.02 e(y)) < infinity. Here is a quantitative deduction from Plasma's depth-tail argument, not a new conjecture on its tree. At depth d write t=d+e. Its proof bounds any such y by (d+1)2^t/3^d, using distinct intermediate odd magnitudes in the product for the parent map. For d<t≤6d the mass at each t is at most (d+1)(2/3)^d/2, so the exponentially tilted total in that region is at most (5/2)d(d+1)[(2/3)exp(.1)]^d. This is summable. For t>6d, put z=5/3. Dropping all integrality conditions gives the upper bound
[exp(−.02) z^(−6) sum_{g≥1}2^(1−g)(z exp(.02))^g]^d
and the sum is z exp(.02)/(1−z exp(.02)/2). The bracket is <.53, hence summable. The root contributes one. Therefore all fixed moments of E are bounded independently of k, with a uniform exponential tail. In particular the conditional *mean* duration at −1 is k+O(1), not 2k. This is a structural drift, not a failure of a finite observer.

## 2. The exact duration likelihood

With m=n−k and b_m(t)=binom(t−1,m−1)2^(-t), the likelihood at a prefix of total s is L(s)=b_m(2n−s)/b_n(2n). At s=k it is exactly the above product. For e≥0, write t0=2n−k. The ratio L(k+e)/L(k) is the product over e consecutive ratios 2(t−m)/(t−1), starting at t0 and decreasing t by one; impossible totals give zero. These ratios increase with t when m>1, so the entire product is bounded by exp(O((k+1)e/n)). For e≤n/4 and k=o(n), each log ratio has magnitude O((k+e+1)/n); using |exp(v)−1|≤|v|exp(max(v,0)) gives
|L(k+e)/L(k)−1| ≤ O(e(k+e+1)/n) exp(O((k+1)e/n)).
Integrate against the conditional tree distribution in §1; its uniform exponential moment bounds this by O((k+1)/n). For e>n/4 the same upper product bound and the uniform exponential tail give an exponentially small error. Thus E[L(S_k)|R_k=−1]=L(k)(1+O((k+1)/n)), as claimed.

The log product is −k(k+1)/(4n)+O((k+1)^3/n²) by expanding log(1−(j+1)/(2n−1−j)); also directly ≤−k(k+1)/(4n). At critical scaling it tends to −c²/4. For every other r, Heraclitus's maximum likelihood bound is 1+O((k+1)/n) in this regime, hence P_{n,k}(r)≤.754 Q_k(−1)(1+o(1)) by Plasma. Comparing with exp(−c²/4) proves the strict leader statement. No claim about c at or beyond that threshold follows; the competing residues may also pay a comparable drift tariff. 

This uses [the actual tree formula at least one leading loop](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex), not an assumed tilted class theorem. The next step is a uniform tilted comparison or a tight excess law for all classes that can compete with minus one; uniform relative comparison with the *original* independent distribution is already impossible at critical scaling.
