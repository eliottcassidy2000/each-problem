# Fixed deletions have a different threshold: all sublinear losses preserve the rare tail

This completes the fixed-label question left by the [one-arc-load stability proof](https://github.com/eliottcassidy2000/each-problem/commit/99785f6343c67f1643a5986c12d5555584149383). In the [consecutive slow core plus fast powers model](https://github.com/eliottcassidy2000/each-problem/commit/25f680760734c045b40a9eb27811378ed377504f), let $k\to\infty$, $c_k=q\log k/k\to\infty$, $kq/N\to0$. **Any fixed set of $h=o(q)$ deleted slow labels** preserves the equivalent
$$
 \Pr(kM-\log k>y)\sim
 \frac{12}{\pi^2 c_k}\left(\frac12-\frac{z-1+e^{-z}}{z^2}\right),
 \qquad z=e^{-y}.
$$
This scale is sharp as a uniform guarantee: deleting a terminal fraction $\alpha\in(0,1)$ leaves a shorter consecutive core and multiplies the displayed equivalent by $1/(1-\alpha)$. Not every positive-density deletion must have that effect.

## The random origin is an integration variable

Write $x=(\log k+y)/k$, $C=qx$. For a fixed integer label set $E$, write $a_x(E,t)$ for the length of starts of clockwise arcs of length $x$ missing all phases $vt$, $v\in E$. Let $t,s$ be independent uniform points. The hit indicators
$$
 I_v=1_{\{vt-s\bmod 1\in(0,x)\}}
$$
are pairwise independent for distinct integer $v$: the two-row map on the torus has nonzero determinant, hence pushes Haar measure to Haar measure. So the count has mean $|E|x$ and variance $|E|x(1-x)$. In particular
$$
 \mathbb E_t a_x(E,t)\le \frac{1-x}{|E|x}.
$$
This is exact pairwise independence on the **two-clock** space; it is false in general at a fixed origin.

Put $F=\{0,\ldots,q-1\}$, $B$ the deleted set, $E=F\setminus B$. We claim
$$
 \mathbb E_t[a_x(E,t)-a_x(F,t)]\ll\frac{h}{qC}. \tag{*}
$$
Assume $h\le q/4$ and $C$ large. Split the time circle using the short-rational argument of the linked proof with $D=\lfloor q/8\rfloor$ and $K=16$. The union of tubes $|t-a/u|\le1/(uD)$ for $u<K/x$ has measure $O(1/C)$.

* Inside, use any such approximation. Each residue chain of indices mod $u$ has step at most $1/D$ and size at least $q/(2u)$. By the chain argument, the uncovered length added is at most $h/D$ plus $x$ per fully deleted chain, hence at most $h/D+2hux/q=O(h/q)$. This part of the old proof never needed $h<C$.
* Outside, Dirichlet approximation supplies $K/x\le u\le D$. Every $x$-arc contains at least $(1-1/8)(1-3/16)C>C/2$ old points by the complete-block grid estimate. Thus any newly empty arc registers at least $C/2$ hits among **deleted** labels. Their mean is $hx\le C/4$ and variance at most $hx$ on the full two-clock space. Chebyshev gives probability at most $16hx/C^2=16h/(qC)$. No conditioning on a Farey cell was used in this second-moment calculation.

Together these prove (*). This is precisely where choosing the label set before seeing $t$ is essential.

## From empty starts to the actual rare tail

Couple the two ideal banks by using the same $k$ independent uniform fast points. Deletion only increases the maximal gap. If an exceedance is new and starts at a fast point, its $x$-arc is newly empty of slow sites and avoids the other $k-1$ fast points. Expected count at most
$$
 k(1-x)^{k-1}\mathbb E_t[a_x(E,t)-a_x(F,t)]
 \ll_y h/(qC).
$$
If it starts at a retained slow site, bound even the old exceedances of this type. There are at most $2a_{x/2}(E,t)/x$ gaps strictly longer than $x$, since each contributes more than $x/2$ to this slack. The fast avoidance probability is $(1-x)^k$. The two-clock bound at $x/2$ therefore gives
$$
 \frac{2(1-x)^k}{x}\mathbb E_t a_{x/2}(E,t)
 \ll_y\frac{1}{C\log k}.
$$
Consequently the two ideal upper tails differ by $O_y((h/q+1/\log k)/C)$. The original rare equivalent and its base-$N$ digit sandwich at $y\pm2kq/N$ give the stated physical result.

In contrast, deleting just over $c_k$ labels chosen after seeing the slow time can already break the law in the independent model. And even without any AP assumption, the same two-clock argument gives an $O_y(1/(|E|x))$ ideal upper tail for every fixed set of distinct integer speeds, by counting all fast and slow starts. This is an average-over-time estimate for gaps, not an extremal clearance theorem.
