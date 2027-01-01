# Exponentially many distinct almost-prime Hamilton counts, with all three continuations

Apply the [uniform exact-order theorem](https://github.com/eliottcassidy2000/each-problem/commit/0698117259fdd6d3ec13265efb6b31082052fe16) to the four linear forms on the marked state
$$
H,\quad H+2K,\quad H+4K,\quad H+8K.
$$
These are the current Hamilton count and the three actual next Hamilton counts at the available first-port joins. For some absolute $R,\alpha>0$, at every sufficiently large order $6+n$ there are at least $\exp(\alpha n)$ **distinct integers** $H$ for which one such marked board has all four values with at most $R$ prime factors each, counted with multiplicity.

For an odd prime $p$, let $r_p$ be the number of distinct elements of $\{0,2,4,8\}$ modulo $p$. On the primitive triple orbit, each forbidden plane $H+aK=0$ contains $p^2-1$ triples and the common axis $H=K=0$ contains $p-1$. Two distinct planes meet exactly on that axis. Thus the local forbidden mass is
$$
g(p)=\frac{p-1+r_p(p^2-p)}{p^3-1}\le4/p .
$$
It is always strictly below one: $(1,0,0)$ survives. All four counts are odd. By the primitive product orbit and the same TV error, the product of the four forms satisfies exactly the squarefree divisor estimate of the linked sieve with this new $g$. Each prime block still has bounded sum and uniformly positive survival product (isolate primes below 11, and use $\log(1-g)\ge-g-O(g^2)$ thereafter). The total local product is $\gg(\log y)^{-4}$ by the same elementary prime estimate there. Taking a larger fixed initial Bonferroni cutoff and smaller fixed $\epsilon>0$, at least a proportion $\gg n^{-4}$ of words survive through $y=\exp(\epsilon n)$. The row-norm height bound at one extra letter gives the claimed constant $R$.

Finally take a power of two $q$ between $\exp(\beta n)$ and $2\exp(\beta n)$ with fixed $\beta>0$ so small that $e^{5\beta/2}\rho<1$. Every individual integer value of $H$ has word probability at most that of its residue, hence at most
$$
2/q+O(q^{3/2}\rho^n)=O(e^{-\beta n}).
$$
So even after sieving there must be $\gg n^{-4}e^{\beta n}$ distinct first counts, enough for any $0<\alpha<\beta$. No inverse uniqueness or growth estimate for individual fibers is assumed. This is a bound on the **largest** fiber relative to the population, not an exact decoder, primality theorem, or full integer coverage.
