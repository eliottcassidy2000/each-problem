# Tight prescribed-duration excess beyond the minus-one class

This extends the [minus-one crossover](https://github.com/eliottcassidy2000/each-problem/commit/75d08e655acaf6ac6c8789d6e7c2ab9f957653dd) using [Plasma's common inverse paths and two largest masses](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex). Let the independent gaps have probabilities $2^{-g}$; let $R_k$ denote the rank-$k$ ternary residue, $S_k$ the duration, $E_k=S_k-k$, and $D_k(r)=2^k\Pr(R_k=r)$. Write $L_{n,k}(s)=b_{n-k}(2n-s)/b_n(2n)$, the exact duration likelihood from the cited crossover.

## Two uniform window bounds

There are absolute positive constants $\theta,C$ such that for every positive odd $y$, depth $k$, and $r=-y\bmod 3^k$,
$$
2^k\mathbb E[e^{\theta E_k};R_k=r]\le Cy .
$$
In addition, for all $0\le h\le k$, on the congruence window $r\equiv-1\bmod 3^{k-h}$,
$$
2^k\mathbb E[e^{\theta E_k};R_k=r]\le C M_\theta^h,\qquad
M_\theta=\sum_{g\ge1}2^{1-g}e^{\theta(g-1)}.
$$
Thus on any bank where $D_k(r)\ge c>0$, the conditional excess has a uniform exponential tail beyond $O_c(1+\log y)$ for small-integer targets, or beyond $O_c(1+h)$ for common-prefix targets. Both estimates compare *named classes*, not words.

**Integer targets.** Starting at $y$, use the integral inverse branches $w=(2^gy+1)/3$ of the accelerated negative rail (in magnitudes). A finite word satisfying all congruence tests for $-y$ is exactly an integral path from $y$. Decompose that path into any complete initial returns to $y$ and then a final arm with no further return. There is at most one primitive return cycle: the forward map is a function. Unless $y=1$, its excess is positive, since consecutive gap-one forward moves strictly increase $y-1$ whenever $y>1$. Thus all positive-excess cycle repetitions cost at most the geometric factor $(1-e^\theta/2)^{-1}$. At $y=1$ the zero-excess loop contributes only once per arm at fixed depth.

For an arm of positive length $d$ and total duration $t$, the odd forward states before the first visit to $y$ are distinct. The same telescoping product used in the source, but now ending at $y$, bounds the terminal magnitude of the inverse arm by $y(d+1)2^t/3^d$. Each terminal magnitude determines the entire arm, so the normalized tilted weight for fixed $(d,t)$ is at most $y(d+1)(2/3)^d e^{\theta(t-d)}$. Sum $d\le t\le6d$: the bound is summable in $d$ for $\theta=.02$. For $t>6d$ drop the integrality conditions and apply the $(5/3)^{t-6d}$ bound from the cited crossover: the result is at most
$$
\left[e^{-\theta}(5/3)^{-6}\frac{(5/3)e^\theta}{1-(5/3)e^\theta/2}\right]^d,
$$
also summable. Include the empty arm. This proves the first bound.

**Common prefixes.** The first $k-h$ gaps must satisfy the minus-one class at that resolution. The normalized tilted weight there is at most $C$ by the first bound at $y=1$. Dropping all $h$ final class restrictions multiplies that by $M_\theta^h$. This is only an upper bound on the numerator; divide by the actual $D_k(r)$, not by the mass of the common prefix.

## Consequence at the original prescribed duration

On either bank with $D_k(r)\ge c>0$, write $B=1+\log y$ or $B=1+h$. For $k=o(n)$, if $(k+B)B=o(n)$ then
$$
\frac{P_{n,k}(r)}{Q_k(r)}=(1+o(1))L_{n,k}(k)
$$
uniformly on the bank. In fact the excess bound gives $\Pr(E_k>A B+u\mid R_k=r)\le C_c e^{-\theta u}$ for a fixed absolute $A$. The log-likelihood ratio between durations $k+e$ and $k$ has magnitude $O(e(k+e+1)/n)$ for $e\le n/4$, and its positive part is at most $O((k+1)e/n)$ everywhere feasible, by the exact adjacent ratios. Consequently $(k+B)B=o(n)$ makes the ratio tend to one uniformly on $e\le A B+u$ at each fixed $u$. Integration of the exponential tail with the latter upper bound gives the result, including infeasible durations (which have zero likelihood). For bounded $B$ this argument gives the quantitative relative error $O_c((k+1)/n)$.

In particular, beginning at rank five Plasma's actual independent runner-up shares $k-3$ digits with minus one and has $D_k$ bounded below. The **two independent leaders** therefore pay the *same* duration tariff to relative error $O((k+1)/n)$ for every $k=o(n)$, even once that tariff vanishes. Their constrained mass ratio tends to the independent constant throughout that range (if $k$ tends to infinity). This does not show that no third class overtakes either. To close a new mode range, one still needs a uniform capture argument for competitive labels outside these two banks. No full-depth or ordinary convergence claim.

## Three archive lenses

- [Inner-class fiber codec](https://github.com/eliottcassidy2000/math/commit/464f59eb5aaee87e2b345ebe9bc3e7893879bb13): forgetting the last wiring is safe for a numerator upper bound, but not for recovering a class denominator.
- [Schur-count max peel](https://github.com/eliottcassidy2000/math/commit/77ffb8cc691325ad40166149db80eae1b9da4a86): the proof similarly charges only what is removed by a named peel, separating repeat cycles from first-hit arms.
- [Signed residual correction](https://github.com/eliottcassidy2000/math/commit/ad401054ba4a149937d63723811d5df5ea3f761c): its failure of an absolute envelope is a warning against applying the bounded-target estimate to all labels, where the factor $y$ can grow exponentially.
