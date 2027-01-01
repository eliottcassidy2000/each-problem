# Odd-cycle packings on a typical fixed-score board: exactly when can we name long supports?

The [annealed count](https://github.com/eliottcassidy2000/each-problem/commit/df11e9ab60ede08a689ef8625611e13f8643d451) averages before normalizing. Here the board is drawn **without Hamilton bias** from a fixed score class, and one normalizes on that board. The comparison retains the labels of all uncovered sites and of the vertex sets of the large cycles, but not the circular orders on those sets.

## Statement

Let $b_i$ be outdegree minus indegree, $B=1+\max_i|b_i|=o(\sqrt n)$, and let $T$ be uniform among labeled tournaments with that feasible imbalance vector. This covers odd regular and even almost-regular boards with prescribed high vertices. On the sampled board choose a vertex-disjoint collection of directed odd simple cycles of lengths at least three, giving a collection with $c$ cycles weight $2^c$. Uncovered sites are called singletons. The sum of weights is the Hamilton path count $H(T)$ by the [Rédei–Berge expansion of Grinberg and Stanley](https://arxiv.org/abs/2307.05569) specialized to a tournament (equivalently the odd-cycle packing identity).

Compare with a permutation on the same labels, all cycles odd, assigned probability $2^{\#\text{cycles}}/(2n!)$, **including** the singletons in that exponent. Write $\nu$ for this law. For an integer $3\le K\le n+1$, observe

1. the full labeled singleton set;
2. the entire multiset of cycle lengths;
3. the unordered family of vertex sets of every cycle of length at least $K$.

Write $\mu_{T,K},\nu_K$ for these observed laws. Then
$$
\mathbb E_T d_{\rm TV}(\mu_{T,K},\nu_K)
=O\!\left(K^{-1/2}+B/\sqrt n+
\sqrt{\frac{B}{n}(1+\log^+(n/K))}\right).
$$
In particular the distance tends to zero in probability **if and only if** $K\to\infty$. With no cycle supports named ($K=n+1$), the bound is $O(B/\sqrt n)$ even though every singleton is still named. Also
$$
\mathbb E_T\left| H(T)/(e\,n!2^{1-n})-1\right|=O(B/\sqrt n).
$$

### 1. Cost of prescribed arcs

Let $F$ be any simple oriented subgraph, total degree bounded by a fixed constant, with $m$ arcs and imbalance vector $a$. Uniformly,
$$
\Pr(F\subset T)=2^{-m}
 \exp\left(\frac{m}{n}+\frac{2b\cdot a-\|a\|^2}{2n}
                    +O(B^2/n)\right). \tag{1}
$$

Here are details of the enumeration input. Use [Isaev, Iyer and McKay, Theorems 1 and 4, Lemma 2, and §4](https://arxiv.org/pdf/1908.01309#page=4) for the ratio of counts on $G=K_n\setminus F$ with imbalance $d=b-a$ and $K_n$ with $d=b$. Each cut on the smaller side $U$ has at least $|U|(n/2-O(1))$ edges, more than the absolute requested imbalance on $U$ for large $n$; parity is correct. Feasibility follows by assigning each edge to its tail with capacities $(\deg_G(i)+d_i)/2$ (the cut condition is precisely Hall's inequality for the edges internal to any vertex set). The maximum degree and expansion hypotheses hold. Their Theorem 4 gives adjacent strength ratios $1+O(B/n)$; diameter at most two gives the same for all pairs.

Write $x_i$ for centered log strengths. In the equations $d_i=\sum_{j\sim i}\tanh((x_i-x_j)/2)$, adding back the missing bounded number of linear terms and expanding gives $x_i=2d_i/n+O(B/n^2)$ since $B^2\le n$. The logarithm of the reciprocal probability factor in Theorem 1 is the sum of edge entropies (expected log likelihood under the fitted probabilities; all orientations with the target scores have equal likelihood). In natural logs it is
$$
|E(G)|\log2-\tfrac18\sum_{ij\in G}(x_i-x_j)^2+O(n^2(B/n)^4)
=|E(G)|\log2-\|d\|^2/(2n)+O(B^2/n).
$$
Indeed $\sum_{i<j}(x_i-x_j)^2=n\sum x_i^2$ and the missing edges cost $O(B^2/n)$.

The weighted spanning tree factor is an inverse square root. Replacing weights $2\lambda_{ij}\lambda_{ji}$ by $1/2$ costs $O(B^2/n)$ in its logarithm by comparing each tree product. With unweighted Laplacian $L_F$, the remaining tree ratio before the inverse square root is $\det_{1^\perp}(I-L_F/n)$, with log $-2m/n+O(1/n)$ by bounded norm and trace $2m$. Finally their Lemma 2 gives the common correction $\psi=-1/2+O(B^2/n)$: degrees are $n+O(1)$ and their $\log(2n/\Delta)$ is bounded. Theorem 1's remainder is smaller. This proves (1), including imbalanced unions of two packings.

### 2. Cancellation of isolated shared edges

Fix a union $P$ of disjoint directed cycles covering $s$ labels. Let $Q$ be an independent uniform relabeling of a given directed cycle type covering the same labels. Let $J$ count shared undirected edges. Put $W=2^J$ when their orientations agree on every shared edge and $W=0$ otherwise. Uniformly over types, for $0\le t\le1$,
$$
\mathbb E[W e^{tJ}]\le 1+O(s^{-1}+t). \tag{2}
$$

First $J$ has bounded exponential moments of every fixed order. Color the edges of $P$ by at most three matchings. For a specified $k$-edge subset of one matching, the probability of appearing in the underlying graph of $Q$ is at most $(2s)^k/(s)_{2k}\le(2e^2/s)^k$, by counting ordered endpoint images under the inverse relabeling. Here $(s)_h$ is falling factorial; the geometric mean of the first $h$ descending factors is at least $(s!)^{1/s}\ge s/e$. Expand the exponential moment on each matching by subsets and use Hölder. The bound remains uniform after exposing the locations of three given labels: ignore at most six incident edges of $P$, and use the same argument on the remaining labels, whose host graph has maximum degree two.

Now $W=\prod_{f\in P}(1+X_f)$ with $X_f=0$ when absent and $+1,-1$ when agreeing or disagreeing. In the subset expansion any selected edge disjoint from the other selected edges kills that term in expectation: interchange its two labels in $Q$. Every remaining nonempty subset contains an adjacent pair. Thus $|\mathbb EW-1|$ is at most $\mathbb E[2^J;\text{some adjacent pair shared}]$. Each of $O(s)$ candidate pairs occurs with probability $O(s^{-2})$ by exposing three images; the conditional exponential moment just proved bounds the cost. Finally $e^{tJ}-1\le tJe^J$, giving (2). This avoids assuming independent signs on different shared edges.

### 3. From one observation to a law on one board

Put $M=n!2^{1-n}$. Under independent fair orientations each specific packing with $u$ singletons and $c$ nonsingleton cycles has expected weight $2^{c-(n-u)}$, exactly $M$ times its permutation probability. Normalization follows from
$$
\exp\!\left(2\sum_{\ell\ {\rm odd}} z^\ell/\ell\right)=\frac{1+z}{1-z}.
$$
Fix an observation $y$ with $\nu_K(y)>0$. Let $Z_y$ be its total packing weight on $T$, $m=n-u$, $D_y=M\nu_K(y)e^{m/n}$. All packings in the observation are balanced, so (1) yields $\mathbb E Z_y/D_y=1+O(B^2/n)$.

To square, draw two independent uniform permutations in the observation. Each named large support is one block, and the $r$ remaining nonsingleton labels are one more block if $r>0$. The cyclic orders in each named block are uniform; on the residual block the type is prescribed and its labels uniformly assigned. These choices are independent across blocks. Write $s_j$ for block sizes and $h$ for their number.

An incompatible union contributes zero. Otherwise the union has $2m-J$ arcs, imbalance minus that of the common arcs, hence imbalance of $\ell^1$ norm at most $2J$. Apply (1) to this union, dividing by $2^{-2m}e^{2m/n}$. The bound is $W\exp(O(B^2/n)+O(BJ/n))$. By (2) and independence,
$$
\mathbb E Z_y^2/D_y^2 \le
\exp\left(O\left(B^2/n+hB/n+\sum_j 1/s_j\right)\right).
$$
When the quantity in parentheses is at most one, use the first moment and Cauchy–Schwarz. Otherwise use the first moment alone. In both cases
$$
\mathbb E|Z_y/D_y-1|\ll B/\sqrt n+\sqrt{hB/n}+
           \sqrt{\sum_{\ell\ge K}C_\ell/\ell}
             +{\bf1}_{r>0}/\sqrt{\max(1,r)}, \tag{3}
$$
where $C_\ell$ counts cycles of length $\ell$.

### 4. Summing the error and the sharp boundary

Under $\nu$, marking one cycle in the series gives $\mathbb E C_\ell\le 2/\ell$ and $\mathbb E u\le2$. Hence $\mathbb E h\ll1+\log^+(n/K)$ and $\mathbb E\sum_{\ell\ge K} C_\ell/\ell=O(1/K)$.

For the residual block an inverse square root, not just its mean size, is needed. Let $g_j$ be the coefficient of $z^j$ in the above exponential series restricted to odd lengths at least $K$. Then $g_0=1$, $g_j=0$ for $0<j<K$, and $jg_j=2\sum_{\ell\ge K\ {\rm odd},\,\ell\le j}g_{j-\ell}$. Induction gives $g_j\le 4/K$ for $j>0$: apart from a possible $g_0$, at most $(j-K+1)/2$ positive-index terms occur. The coefficient for lengths $3\le\ell<K$ is at most two by domination. Consequently for $0<r<K$,
$$
\Pr_\nu(r)\le \sum_{u=0}^{n-r} \frac{2^u}{u!}\,g_{n-r-u}
\le 4e^2/K+2^{n-r}/(n-r)! .
$$
Sum against $1/\sqrt r$. The first part costs $O(K^{-1/2})$; for the factorial part split at $r=n/2$ and use $K\le n+1$. The tail $r\ge K$ costs at most $1/\sqrt K$.

Average (3) using Jensen, and replace $e^{m/n}$ by $e$ at mean relative cost at most $\mathbb E u/n$. This bounds the expected $\ell^1$ distance of $Z_y/(eM)$ from $\nu_K(y)$ by the stated order. Normalizing by the actual sum costs at most that same distance again by the triangle inequality. Taking $K=n+1$ and summing also gives the asserted Hamilton estimate.

Conversely, along any subsequence with bounded threshold choose a fixed odd $\ell\ge3$ at least as large as those thresholds. Given $T$, the event that some reported $\ell$-support induces a transitive subtournament is impossible for the packing. Under $\nu$ the probability of at least one $\ell$-cycle stays positive by the first two factorial moments $2/\ell,(2/\ell)^2$ for $n>2\ell$. Choose one such cycle uniformly if present. Independently over $T$, its support is transitive with probability $(1+o(1))\ell!2^{-\binom{\ell}{2}}$ by (1). This gives a positive lower bound on expected TV, ruling out convergence in probability since TV is bounded. Even a fixed large cutoff cannot replace a diverging cutoff.

The result concerns typical labeled boards with bounded or slowly growing prescribed imbalance. It is not uniform over individual boards, a theorem on maximizers, or a comparison retaining the actual arcs of long cycles.
