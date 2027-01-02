# The unrestricted adaptive Hamilton-planting constant is a limit of capped Gaussian Bellman problems, with an error bound

A tournament on $n$ sites is either fair or has a uniformly random directed Hamilton path planted. Let $A_n(c)$ be $n$ times the optimum transcript total variation using at most $\lfloor cn\rfloor$ distinct adaptive edge queries, $c>0$ fixed. There is no prechosen set of hubs.

**Theorem.** $A_n(c)$ converges to $A(c)$ for every $c>0$. For every integer $q\ge1$, put $r=\lfloor cq\rfloor$. Start $r$ bins at zero and make $r$ sequential allocations. At each step, choose any bin used fewer than $q$ times and add an independent $N(0,1/q)$ to its score. Define
$$V_q(c)=\tfrac12\sup E\left|\sum_i X_i^2-r/q\right|.$$
Then
$$
\boxed{0\le A(c)-V_q(c)\le 2\sqrt{\frac{c}{q}\left[1+\log(4(1+cq))\right]}.}
$$
In particular $A(c)=\sup_q V_q(c)$. The $q=2,c=2$ member is the [nonradial four-batch problem](https://github.com/eliottcassidy2000/each-problem/commit/046f19baca5617665b699352cf5700acfdab4303). The [strict adaptive gain](https://github.com/eliottcassidy2000/each-problem/commit/e10570068ed89ff57317be07396e21193c88def0) above one and the one-star optimum below it are consistent with this characterization. The bound is for approximation, not an assertion that any finite mesh is optimal.

## 1. The one-bin upper relaxation

Use the [adaptive colored-path tail and one-endpoint comparison, §§1–3](https://github.com/eliottcassidy2000/each-problem/commit/94ce1eb9c6ebc364652e6cf8d42dfd6cc989ca14), related to the [earlier stopped-score budget](https://github.com/eliottcassidy2000/math/tree/856869a4168f5293630d2c76447c82185604bf0b/research/adaptive_wedge_query_sharp_asymptotic_20261213). Pad to $m=\lfloor cn\rfloor$ queries. At a predictable endpoint of higher previous degree assign the new sign in its own orientation. These are fresh symmetric signs under the fair law. The whole transcript can be simulated from the allocated signs and the policy coins. The cited comparison replaces the scaled TV, uniformly up to $o(1)$, by
$$\frac{1}{2n}E|Q|,\qquad Q=\sum_i S_i^2-m.$$
Here $S_i$ accumulates the signs assigned to site $i$; the centering can use $n$ rather than $n-1$ in the denominator since $E\sum S_i^2=m$. Relax all constraints except at most $n$ assignments per bin.

## 2. Ignore the first batch in the payoff, not in the decisions

Take $b=\lceil n/q\rceil$. The original policy still sees every sign. For scoring alone start each bin from zero *after* its first $b$ visits. Write $Q_0$ for the sum of these restarted squares minus the number of scored signs.

Let $D_i$ be the partial sum in bin $i$ stopped at its first $b$ signs, and $Z$ the largest absolute such partial sum, over bins and times. Despite arbitrary discovery and selection of bins,
$$E Z^2\le4b\{1+\log[4(1+m/b)]\}.$$
To see this, let $d_i$ be the corresponding stopped count. The sum over bins of
$$e^{-\lambda^2 d_i/2}\cosh(\lambda D_i)-1$$
is a supermartingale starting at zero. Stop at the first crossing of level $x>0$ in absolute value or at time $m$. On a crossing one bin contributes at least $\tfrac12 e^{\lambda x-\lambda^2b/2}-1$; the other terms together are at least $-\lambda^2m/2$ by $e^{-u}\ge1-u$. The latter bound alone works on no crossing. Hence with $\lambda=x/b$, $t=x^2/b$,
$$\Pr(Z\ge x)\le(2+(m/b)t)e^{-t/2}\le4(1+m/b)e^{-t/4}.$$
Integrate the minimum with one. Notably the logarithm prices $m/b$, **not** $n$.

Each step of $Q-Q_0$ is twice a fresh sign times the selected bin's previous stopped score. Martingale isometry gives
$$\frac1{2n} E|Q-Q_0|\le\sqrt{m E Z^2}/n.$$

## 3. The discarded prefix prepays all rounding, even with many arms

Generate each unscored sign by a private coin. For the scored part, whenever a bin requires another sign but has none in reserve, draw a full batch of $b$ fair signs for it. Feed the original policy one sign at a time, without using any unseen reserve to choose queries. In a bin used $d$ times the total number of signs bought in full batches is
$$b\left\lceil(d-b)_+/b\right\rceil\le d.$$
Thus at most $q$ batches per bin are bought and at most $\lfloor m/b\rfloor\le r$ in total. No extra budget for rounding or prior limit on discovered bins is assumed.

At termination, include the unused reserves in the scored sums and subtract their lengths as well. Given the transcript of consumed signs, unused signs are still independent and fair: the purchasing and consumption decisions never inspected them. The resulting centered sum has conditional expectation $Q_0$. Jensen therefore only increases the absolute objective. Pad with new batches to $r$ by the same martingale argument. At most $r$ bins receive paid batches and they can be relabeled in order of first purchase. This is a legal batch strategy with private coins: from a batch sum the order of its signs can be sampled conditionally by private randomness, and even a strategy seeing that order cannot exceed the Bellman optimum based on sums.

## 4. Limits in both directions

For fixed $q$ each paid batch divided by $\sqrt n$ converges in quadratic transport to $N(0,1/q)$ by the CLT and second moments. Here and for the matching lower bound this convergence passes through optimization: couple independent increments one by one, simulating the other observation conditionally from each actual draw. The simulated policy therefore uses the identical actions in both models. If the increment RMS error is $e$, the final score vector difference has RMS norm at most $re$ by the triangle inequality. The two score-vector RMS norms are bounded by square roots of the total variances by predictability. Cauchy–Schwarz controls the difference of the squared norms in $L^1$. The deterministic centering difference tends to zero. Private randomization cannot beat the supremum over pure policies. Thus the upper limit is at most $V_q$ plus the displayed error from §2.

Conversely reserve $r$ actual candidate hubs; a batch queries $\lfloor(n-r)/q\rfloor$ fresh edges from its chosen hub to the common exterior. Total cost is at most $cn$, and no hub runs out of edges. The combined centered exterior score has second moment at most $4mr^2$, since each reveal contributes twice a fresh sign times a prior exterior score of magnitude at most $r$. This is negligible after division by $n$ for fixed $q$. The quadratic likelihood expansion and the same transport argument therefore give $\liminf A_n(c)\ge V_q(c)$. For $r=0$ take $V_q=0$. Let $q\to\infty$ in the gap between limsup and liminf to finish.

## 5. Certified finite approximation

Use backward induction from the terminal payoff, updating by the maximum of one-step expectations over unsaturated bins; exchangeable bins can be sorted by (usage, absolute score). Refining $q$ by an integer factor cannot decrease the value by grouping increments and padding. For a finite-state alternative round each normal increment symmetrically on a bounded grid, clipping the tails. If $e$ bounds the RMS rounding error, the same coupling bounds the Bellman-value error by
$$\tfrac12 r e(2\sqrt{r/q}+r e)$$
using the **same** centering in the approximate terminal payoff. The clipping and rounding error is bounded by the mesh plus the square root of a Gaussian tail second moment. For fixed rational $c$ this gives arbitrary precision by finite integration and maximization. The state space may be huge; no efficient high-precision runtime or analytic optimal policy is asserted.
