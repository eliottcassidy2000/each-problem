# A single unweighted Hamilton-path count reads the quadratic score statistic

For **every** tournament $B$ of known order $n\ge3$, add two transitive blocks $L,R$ of sizes $s=\lceil12n\log n\rceil$ (natural log) and $n$, with $B\to L\to R\to B$. The resulting tournament is strong, has $O(n\log n)$ sites, and its one ordinary spanning Hamilton-path count determines the exact number of cyclic triples in $B$. In fact a threshold depending only on $n$ recognizes regularity at odd order. No edge weights, color-contiguity restrictions, repeated queries, or derivatives of the returned value are required. This is a theorem about an **enlarged** board, not recovery from the bare count of $B$.

## 1. The decoder

Let $P_r(B)$ count ordered decompositions of all names into $r$ nonempty directed paths, singletons permitted. For a transitive block of size $a$ this count is the number $S(a,b)$ of surjections onto $b$ labeled boxes (here $b$ is the number of paths); set it to zero outside $1\le b\le a$. Indeed each box has a unique increasing path. Compare the [ordered cover polynomial](https://github.com/eliottcassidy2000/each-problem/commit/004da38d5965d1dca10669959c42bd1797e47e47) and [shared-pin spacer selector](https://github.com/eliottcassidy2000/each-problem/commit/71a1a871bd35891266fa38f9bc367e9e73711c71).

Use $w(r,b,c)$ for the number of words with these positive multiplicities in $B,L,R$ following the periodic order $BLRBLR\cdots$ with arbitrary starting phase. This is at most three. Set

$$W_r=\sum_{b,c}w(r,b,c)S(s,b)S(n,c).$$

The unweighted count $H$ of the enlarged board is $\sum_{r=1}^n P_r W_r$. Split each path into maximal single-block runs, whose order is forced by its first block. Conversely an ordered cover of each block interleaved by the chosen run word gives exactly one such path. All $W_r$ are known from the sizes alone.

The two highest coefficients are universal: $P_n=n!$ and $P_{n-1}=(n-1)!\binom n2$. The next coefficient is

$$P_{n-2}=(n-2)!\left(3\binom n4+\binom n3+2c_3(B)\right).$$

There are two disjoint arcs or one path on three sites; every triple has one such path if transitive and three if cyclic. It is the bracketed integer, rather than the entire factorial multiple, that we will isolate.

## 2. The tail cannot carry into that place

For $r=n-2$ take the specific run word beginning with $L,R$ followed by $n-2$ copies of $B,L,R$. This gives $b=c=n-1$. Thus

$$W_{n-2}\ge\tfrac12(n-1)^s n!$$

by $S(n,n-1)=(n-1)!\binom n2\ge n!$ and the missing-box union bound $(n-1)e^{-s/(n-1)}<1/2$.

For $r=n-j$ with $3\le j\le n-1$, we have $b,c\in\{r-1,r,r+1\}$ whenever $w$ is positive. By cutting permutations,

$$P_r\le n!\binom{n-1}j\le n!n^j,\qquad S(n,c)\le n!n^{j+1}.$$

Also $S(s,b)\le(n-j+1)^s$. There are at most 27 weighted word choices for each $r$. The tail need only be less than $(n-2)!W_{n-2}$ to read the integer $P_{n-2}/(n-2)!$, not necessarily less than $W_{n-2}$. Accordingly use the following normalized decoder:

$$\boxed{\,D=\left\lfloor\frac{H-W_n n!-W_{n-1}(n-1)!\binom n2}{(n-2)!W_{n-2}}\right\rfloor,\qquad
2c_3=D-3\binom n4-\binom n3.\,}$$

Indeed the tail divided by this denominator is bounded above by

$$54\sum_{j=3}^{n-1}n^{2j+3}e^{-s(j-2)/(n-1)}
\le54\,n^{-3}/(1-n^{-10})<1$$

for $n\ge4$ and is empty for $n=3$. The bound uses $n!/(n-2)!\le n^2$. The sizes can be increased, e.g. use $12n\lceil\log_2 n\rceil$ to avoid real rounding.

## 3. What is read

For skew adjacency $A$, writing $d$ for the outdegrees, the identity $c_3=\binom n3-\sum_i\binom{d_i}2$ counts transitive triples by their source. Thus

$$\|A\mathbf1\|^2=\frac{n(n^2-1)-24c_3}{3}.$$

For odd $n$ the maximum $c_3=n(n^2-1)/24$ is equivalent to regularity. Substituting the corresponding $D$ in the boxed decoder gives the raw threshold $H\ge W_n n!+W_{n-1}(n-1)!\binom n2+(n-2)!W_{n-2}D_{\rm reg}$.

In normalized $\frac1{n!}\sum_\pi\prod_{a<n}(1+t A_{\pi_a,\pi_{a+1}})$ the quadratic coefficient is $1-\|A\mathbf1\|^2/[n(n-1)]$: disjoint edge terms cancel upon reversal of one selected pair, and adjacent terms sum over distinct triples. Hence the single count recovers this coefficient exactly. In the [poset construction](https://github.com/eliottcassidy2000/each-problem/commit/25c77e072f09a6915afec7912dbe56d9b5d719c5), if all cover rows have two equal positive signs and all noncovers are checkerboards, a surviving plus site loses two score units per deleted cover; the minus site gains them. Protected scores stay zero. So this threshold detects any specified deleted ideal versus nonideal, whenever the residual size is at least three and the stipulated regular coding exists. Signed cancellations require a separate test. No assertion about attaining arbitrary Hamilton numbers follows.

## Check

For every labeled input of orders 3, 4 and 5 (8, 64 and 1,024 boards), enumerate ordered covers directly by appending an unused name with either a cut or a legal arc. At $s=40,67,97$ respectively the integer extraction agrees throughout with the direct triple counts. At order 3 and the much smaller $s=4$, direct subset dynamic programming over all ten sites also reproduces the run expansion on all eight boards.
