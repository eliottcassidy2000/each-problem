# One root works for every depth: summable sieving on a ternary continuation tree

The [linear prime-factor theorem](https://github.com/eliottcassidy2000/each-problem/commit/9dd33628b993332e118d34d88453296b84145441) first chooses the depth and then the realization. In fact there are absolute $C,\alpha>0$ such that for each sufficiently large cost $n$, at least $\exp(\alpha n)$ distinct starting Hamilton counts have a realization satisfying
$$
\Omega(H_w)\le C(1+|w|)\quad\text{for every finite continuation word } w
$$
**on that very same marked board**, with no branch or depth excluded. The earlier lower bound works at every depth on every board, so the order of growth of the worst descendant cost is sharp. We give the extra argument; use the uniform mixer, height bounds, primitive triple law and notation of the linked proof.

### 1. Share the sieve budget across layers

Use all layers $d$ with $s_d=(3^{d+1}-1)/2\le\sqrt n$. At layer $d$ require that no first-coordinate form at depth exactly $d$ be divisible by primes
$$
2s_d<p\le y_d=\exp\left(\frac{\epsilon n}{(d+1)^2 s_d}\right).
$$
These intervals need not be disjoint. For each prime use **one** bad event, the union over all applicable nodes. Its mass $g(p)$ is at most $s_D/p<1/2$ if $D$ is the largest applicable depth. Put $V=\prod(1-g(p))$. The bound $g(p)\le\sqrt n/p$ yields $V\ge\exp(-O(\sqrt n\log\log(3n)))$.

Partition by $y_0^{2^{-j-1}}<p\le y_0^{2^{-j}}$ and use the interval Bonferroni argument of the linked proof. Let $D_j$ be the largest sieved depth with $y_{D_j}>y_0^{2^{-j-1}}$. Thus the sum of bad masses in block $j$ is at most $B s_{D_j}$. Use even cutoff $m_j=2\lceil D_*(s_{D_j}+j+1)\rceil$ for a large absolute constant $D_*$. The relative block errors again sum to at most $1/8$ by the identical factorial estimate. This time the cost is controlled by
$$
\sum_{j\ge0}2^{-j}s_{D_j}
\le\sum_{d\ge0}s_d\sum_{2^{j+1}>(d+1)^2s_d}2^{-j}
\le 4\sum_{d\ge0}(d+1)^{-2}.
$$
Consequently every sieve modulus $l$ is at most $e^{\tau n}$ by choosing $\epsilon$ small after the cutoff constant. This is where the squared depth price is useful. All estimates remain valid after deleting any set of primes from the sieve. The full success event $E$ has probability at least $(7/8)V$ minus exponentially small error.

### 2. Reinsert a divisor without paying twice for its primes

For every depth $0\le d<c_* n$ let $k_d=\lceil A(d+1)\rceil$ and $z_d=e^{\tau n/k_d}$. Let $\mathcal P_d$ consist of odd primes at most $z_d$ **outside the interval for this depth**, or all such primes if this depth was not sieved. Uniformly,
$$
\sum_{p\in\mathcal P_d}1/p\le C_0(d+1).
$$
Indeed the primes up to $2s_d$ satisfy it by the harmonic sum, and the successive squaring blocks above $y_d$ cost $O(1+\log^+(\tau (d+1)^2s_d/(\epsilon k_d)))=O(d+1)$. For unsieved depths $\log n=O(d+1)$ suffices. Constants here are independent of $A\ge1$.

Fix a node at depth $d$ and a divisor $b$ composed of exactly $k_d$ primes from $\mathcal P_d$, with repetitions, so $b\le e^{\tau n}$. Some of these primes may have been sieved for **other** depths. Drop all primes dividing $b$ from the upper sieve before testing $b\mid H_w$. This enlarges the event and restores independence in the model. Its upper main term is bounded by
$$
\frac{2V}{b}\prod_{p\mid b}(1-g(p))^{-1}\le \frac{2V}{b}\,2^{\omega(b)}
$$
with $g=0$ on unsieved primes and $\omega$ counting **distinct** primes. Hence the sum over all these $b$ is at most
$$
2V\,2^{-k_d}\prod_{p\in\mathcal P_d}\left(1+\frac{4}{p-2}\right)
\le 2V\,2^{-k_d}\exp(C_1(d+1)).
$$
This uses weight two just once per distinct prime; two is excluded. Summing over $3^d$ nodes and all depths costs at most $V/8$ by taking $A$ large.

### 3. Uniform errors and the infinite tail

For each node the remaining errors sum over $b,l\le e^{\tau n}$. Even allowing every ordered pair, the TV error bound gives $O(e^{5\tau n}\rho^n)$ by counting pairs and using $(bl)^{3/2}\le e^{3\tau n}$. Choose $\tau$ first with $e^{5\tau}\rho<1$. Then choose $c_*>0$ last so the sum over $O(3^{c_*n})$ nodes remains exponentially small. Thus at least $V/2$ of all words satisfy $E$ and avoid every excessive divisor. Each node then has fewer than $k_d$ factors up to $z_d$, with multiplicity, and $O(k_d)$ above it by $\log H_w=O(n)$. For **all** $d\ge c_*n$, the deterministic height bound alone gives $\Omega(H_w)=O(n+d)=O(d+1)$ simultaneously. The exponential scalar point-mass bound gives the distinct starting values.

This is a uniform worst-branch theorem, not a prime-value result. In particular a node with high 3-adic valuation is allowed, but the linear budget is charged where it first occurs.
