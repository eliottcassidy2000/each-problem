# A sharp unit-supported continuation bound on the common Syracuse prefix

Source: [common inverse paths](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex#L194-L240). Use its tree of positive odd labels rooted at 1, with children $(2^g y+1)/3$ when integral, omitting the root loop. Write $k(y)$ for depth and $e(y)$ for total $\sum(g-1)$. Let $C_r=\sum_{k(y)\le r}2^{-e(y)}$. We use the source's [stated uniform bound](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex#L45-L53) $C_r<1.463$ as input for one numerical comparison.

On residues modulo $3^h$, $h,r\ge1$, define
$$
K_r f(b)= C_r^{-1}\sum_{k(y)\le r}2^{-e(y)} f(2^{e(y)}b-y).
$$
Then for every function supported on the units, with uniform measure and $1\le p\le\infty$,
$$\|K_r f\|_p\le (20/21)^{1-1/p}\|f\|_p.$$
In particular the supremum norm constant is sharp uniformly over $r,h$. The map is a convex combination of permutations, so a strict unrestricted contraction would be false.

Indeed put $L_i=\sum 2^{-e(y)}$ on vertices of depth at most $r$ with $y\,2^{-e(y)}\equiv i\bmod 3$. At a row $b\equiv i$ exactly this weight is killed. Thus the exact restricted infinity norm is $1-\min_i L_i/C_r$, attained by the indicator of all units. At depth one, gaps $1,3,5$ (counting the root as the loop) give $y=1,3,11$, with phases $1,0,2$. Adding six to a gap repeats this phase and multiplies the weight by $1/64$. The three masses in this order are $(64,16,4)/63$ and $C_1=4/3$. At every later depth the root and 3 alone give losses at least 1 and $1/4$ in phases 1 and 0. Phase 2 has at least $1/16+1/64=5/64$ from 11 and the path $1\to43\to29$ of gaps $(7,1)$. Since $(5/64)/1.463>1/21$, these depths have strict slack. Without the cited bound the row formula and the lower bound $5/(64 C_r)$ on the lost proportion at $r\ge2$ still hold.

For finite $p$, apply Hölder on the surviving terms of each row to get $|K_r f|^p\le(20/21)^{p-1}K_r(|f|^p)$ and sum using permutation invariance. For the actual continuation $D_h$ the source's prefix identity gives the same bound for $D_{h+r}(-1+3^r b/2^r)/C_r$ in terms of $D_h$. The output need not be supported on units, so iterating the factor without a new support check is invalid. Nor is this a bound for every physical integer orbit.