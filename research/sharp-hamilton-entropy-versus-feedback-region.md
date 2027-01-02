# Sharp joint region for Hamilton entropy and feedback distance

This fills in the interior and the missing upper bound in the [S103 two-segment construction](https://github.com/eliottcassidy2000/each-problem/commit/afd0ec0f3a3351ffafc5ba2465e9dfc7ad268401). Let $H(T)$ be the number of directed Hamilton paths and $\tau(T)$ the minimum number of backward arcs over all linear orders. Write
$$
 D=\log H(T)/\log(n!),\qquad R=\tau(T)/\binom n2 .
$$

**Theorem.** The full region of limiting pairs $(D,R)=(\alpha,\beta)$, also if every tournament is required to be strong, is
$$
 0\le\alpha\le1,\qquad 0\le\beta\le\alpha^2/2 .
$$
Uniformly for large $n$,
$$
 R\le D^2/2+O\!\left(\sqrt{\log\log n/\log n}\right).
$$
In particular, positive feedback density does not force full Hamilton entropy, but density $1/2$ does. The pair $(1/2,1/8)$ lies on the sharp curved boundary.

## 1. Decompose at sparse directed cuts

Fix $0<\delta<1/4$. Split a block if it can be ordered as $A,B$ with fewer than $\delta |A||B|$ edges going from $B$ to $A$. Recurse on both sides, retaining their order. Call terminal blocks of size at least $\delta n$ large, and let $x n$ be their total size.

The cross-block cost is at most $\delta\binom n2$: each pair separates once. A random internal order pays half the internal pairs in expectation, so choose an order no worse in each block. The small blocks have sum of squared sizes at most $\delta n^2$, the large ones at most $x^2n^2$. Hence
$$
 R\le \delta+\frac{n}{2(n-1)}(x^2+\delta).
$$
We need the large blocks to contribute nearly $x n\log n$ to the log path count. Mere strong connectivity would not do this.

## 2. Short routes through a reserved set

In a terminal block of size $m\ge\delta n$, every cut has at least a $\delta$ fraction of its edges in each direction. After deleting any $z\le\delta m/4$ vertices the fraction in each direction is still at least $\delta/2$: put deleted vertices on the larger side of a remaining cut $U,V$, $|U|\le|V|$, and subtract at most $z|U|$ arcs per direction. More precisely,
$$
 \delta |U|(|V|+z)-z|U|\ge(\delta/2)|U||V|
$$
because $(1-\delta)z\le \delta(m-z)/4\le\delta|V|/2$.

An outward ball gains at least $\delta/2$ of its complement in each step, by dividing the cut count by its current size. After $\lceil3/\delta\rceil$ steps it covers over half the vertices. The same holds backwards at a target. Thus any ordered pair can be linked by a simple directed path of length at most $L=2\lceil3/\delta\rceil$.

For every ordered pair without a direct edge, greedily find
$$
 t=\lfloor\delta m/(4L)\rfloor
$$
internally disjoint such paths by deleting previous interiors. Do this separately for each pair. Mark vertices independently with probability $\delta$ to form a reservoir. In each list, the events that a path has all internal vertices marked are independent, each of probability at least $\delta^L$. Put $u=t\delta^L$. The probability fewer than $u/2$ succeed is at most $\exp(-u/8)$ by the binomial lower tail. The probability the reservoir exceeds $2\delta m$ is at most $\exp(-\delta m/3)$. When $u\gg\log m$ a union bound supplies a common reservoir satisfying all requirements. Dependencies between different pairs do not matter.

## 3. Ordered packets, keeping the factorial contribution

Let $b=\lceil64L^2\delta^{-L-1}\rceil$. Fix a bulk set outside the reservoir of size $M$ equal to the largest multiple of b that fits; $M\ge(1-2\delta)m-b$. Order its vertices in packets of b, forgetting order inside each packet only. In each packet choose a deterministic Hamilton path by insertion. Join successive packet paths directly, or by a reserved path for the required pair of endpoints. For $t\ge\delta m/(8L)$ the total number of previously used interior vertices is always at most
$$
 Lm/b\le u/8.
$$
Each such vertex spoils at most one route in the current list. Neither earlier bulk vertices nor future ones can be used as connectors.

Insert all leftover vertices in the resulting path. In a tournament a vertex can always be placed before the first vertex it beats, or at the end if there is none. The ordered packets are recoverable by restricting the final order to the fixed bulk set and slicing every b entries. Therefore
$$
 H(T[\text{block}])\ge M!/(b!)^{M/b}.
$$
For disjoint blocks their path counts multiply as a lower bound. To see this without any cycle identity, merge two directed lists by taking whichever head beats the other, repeating until one list is exhausted. The chosen head beats either possible next head. Both original orders can be read back by restriction. Iterate and insert all unused sites.

Now take $\delta=\sqrt{\log\log n/\log n}$. Then $\log b=O(\delta^{-1}\log(1/\delta))=O(\delta\log n)$, $b=n^{o(1)}$ and $u\ge n^{1-o(1)}$ uniformly on large blocks. The number of such blocks is at most $1/\delta$, so rounding costs at most $b/\delta=o(\delta n)$ sites. Since $M\ge m/2$ eventually, $\log M\ge\log n+\log(\delta/2)$. Summing the packet bounds gives
$$
 \log H(T)\ge (x-O(\delta))n\log n.
$$
Consequently $x\le D+O(\delta)$; substitution in the cut estimate proves the upper bound.

## 4. All points are attained

For $\beta>0$ set $\theta=\sqrt{2\beta}\le\alpha$. Use one large block of relative size $\theta$ on $N=n-2$ vertices, and divide the rest into blocks of size $\lfloor N^\gamma\rfloor$ and a remainder, with $\gamma=(\alpha-\theta)/(1-\theta)$ if $\theta<1$. For $\gamma=1$ instead take $\lfloor N/\log N\rfloor$. If $\theta=1$ use just the large block. For $\beta=0$ omit it and take $\gamma=\alpha$.

As in S103, choose the large block on m sites with $H\ge(1-o(1))m!/2^{m-1}$ and $R=1/2-o(1)$. For clarity, a random tournament has the displayed mean without the $1-o(1)$ factor. The union bound for the event some order has backward fraction less than $1/2-m^{-1/4}$ is at most $m!\exp(-2m^{-1/2}\binom m2)=o(2^{-m})$, so removing these boards loses a negligible share of the mean even at the trivial upper bound $m!$. Other blocks need only reach their respective means.

Order the blocks transitively to get A and add two vertices with $A\to x\to y\to A$. This is strong. Each path breaks upon removing the two vertices into at most three pieces traversing the blocks in order. For sizes $b_i$, recording the two-vertex order, the piece of each old vertex, and the within-block lists gives at most $2\cdot3^N\prod_i b_i!$ paths. Concatenation gives at least $\prod_i H(B_i)$. Feedback differs from the sum of block costs by at most $2N+1$. Thus the limits are $D\to\theta+(1-\theta)\gamma=\alpha$ (or 1 for $\theta=1$) and $R\to\theta^2/2=\beta$.

The normalization and the strongification device are S103's. The sparse-cut lower bound is what rules out every point above this curve. It is not an exact finite-n envelope or a construction for specified integer Hamilton counts.
