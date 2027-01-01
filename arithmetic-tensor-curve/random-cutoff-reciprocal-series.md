# Random detector cutoffs: an exact series test for success infinitely often

Let $q(r)$, $r=1,2,\ldots$, be a uniformly computable nondecreasing sequence of reals with Martin-Löf random limit $s\in(0,1)$. A randomized algorithm, given $k\ge1$, uses fair coins and may return an integer $r$ or run forever. Define its **unconditional** success probability
$$p_k=\Pr[\text{returns }r\text{ with }s-q(r)\le 2^{-k}].$$
The algorithm has no access to $s$. It can use the given algorithm for $q$.

**Theorem.** For any computable integer function $g(k)\ge1$ there exists a partial randomized algorithm with
$$p_k\ge g(k)2^{-k}\quad\text{for infinitely many }k$$
if and only if $\sum_k 1/g(k)$ diverges. No monotonicity assumption on $g$ is required. In the convergent case every algorithm even satisfies
$$\sum_k 2^k p_k/g(k)<\infty.$$
In contrast, for every algorithm halting almost surely on each input, and **every** positive computable real sequence $\delta_k$, one has $p_k<\delta_k$ eventually.

Thus a partial algorithm can attain $k\lceil\log_2(k+1)\rceil 2^{-k}$ infinitely often, but no partial algorithm can attain $k\lceil\log_2(k+1)\rceil^2 2^{-k}$ infinitely often. Almost-sure termination rules out even $2^{-2^k}$ infinitely often. These are frequency-of-success claims, not an effective prediction of which inputs succeed.

## Upper bounds

For each input enumerate disjoint halting coin cylinders $\sigma$ with their returned radii $r_\sigma$, using the bits actually read. Put
$$f_k(x)=\sum_\sigma 2^{-|\sigma|}\mathbf1_{(q(r_\sigma)-2^{-k},\,q(r_\sigma)+2^{1-k})}(x).$$
This is uniformly lower semicomputable, has integral at most $3\cdot2^{-k}$, and $p_k\le f_k(s)$. If the reciprocal series converges then $F=\sum_k2^kf_k/g(k)$ has finite integral. Such a nonnegative lower semicomputable function is finite at every Martin-Löf random real: fix an integer $C>\int F$; the effectively open sets $\{F>C2^n\}$ have measures at most $2^{-n}$. Existence of that single integer suffices; no effective series tail was assumed.

For almost-sure termination choose a computable positive rational lower bound $d_k<\min(1,\delta_k)$ and enumerate cylinders up to finite mass $>1-d_k$. Let $R_k$ be the largest returned radius in this list. If $p_k\ge\delta_k$, at least one listed radius succeeds, hence so does $R_k$ by monotonicity. The same enlarged interval at $q(R_k)$ has length $3\cdot 2^{-k}$. The sum of their indicators has finite integral, so the random $s$ belongs to only finitely many. This argument does not require any runtime bound, only almost-sure termination.

## Lower bound: cheap guesses at an unpredictable set of precisions

Put $\ell_k=\lceil\log_2 g(k)\rceil$. Skip $k$ with $\ell_k>k$ (their reciprocal sum is finite). Let $E_k$ be the event that the last $\ell_k$ bits of the first $k$ binary digits of a uniform real are zero. Its probability $a_k=2^{-\ell_k}$ is between $1/(2g(k))$ and $1/g(k)$. Empty tests always pass.

**Overlap lemma.** In any finite block of retained indices the number $Z$ of successes has variance at most $3\mathbb E Z$. Indeed for $i<j$ the two tests are independent if the suffixes do not overlap; otherwise $E_j$ requires at least the $j-i$ fresh bits after $i$ to be zero. Thus
$$\Pr(E_i\cap E_j)\le a_i 2^{-(j-i)}$$
in the overlapping case. Summing covariances and using $\sum_{d\ge1}2^{-d}=1$ proves the bound.

Since $\sum a_k=\infty$, form consecutive disjoint computable blocks with expectation at least $3\cdot2^b$ in block $b\ge1$. By Chebyshev the zero-success events have measures at most $2^{-b}$; they are effectively clopen in bit space. By the finite-integral argument above every Martin-Löf random binary sequence has successes in all but finitely many blocks. This applies to the binary digits of $s$ (dyadic endpoints have measure zero and are not random).

On input $k$ guess the first $k-\ell_k$ bits fairly, append $\ell_k$ zeros and call the resulting dyadic lower endpoint $x$. Dovetail the tests $q(r)>x$ and return the first certified $r$. This may run forever. Whenever $s\in E_k$, the correct guess has probability $2^{-(k-\ell_k)}\ge g(k)2^{-k}$. Then $x<s<x+2^{-k}$, so the search terminates successfully. This proves sufficiency.

## Applications and limits

1. The [unmarked quartic shell construction](https://github.com/eliottcassidy2000/each-problem/commit/ec38d0d375ded368fc1f4f88e5e52c3a8a75c77c) supplies $q(j)$ as the successful fraction in block $j$ for a universal machine. Its total variation error is exactly $s-q(j)$. This example needs no physical input, just the classical Martin-Löf randomness of a universal prefix-free halting probability.
2. Conditional on [Newtonian V, mass at infinity and detector errors](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Newtonian-explosions-and-superlinear-escape-in-the-semiclassical-limit-December-29-2026/build/main.tex#L6696-L6722), use any one of its computable increasing radius tests in the computable six-equal-mass Gaussian case. Integer radii suffice by monotonicity. The same series test applies to choosing a large enough physical window. It relativizes to the oracle in that theorem when the selector, $g$ and $q$ are computable in the oracle and $s$ is random relative to it.
3. This only uses one-sided computable approximation and randomness of the limit. A noncomputable limit alone does not justify the integral-test step. It is not an undecidability result for a deterministic orbit problem.
