# Erdős #142: inverse capacity of ranked residuals and a stronger rank-64 fence

The [ranked-gap population bound](https://github.com/eliottcassidy2000/each-problem/commit/2b1de317d9dc7d544a6350378780f2f5d51c4160) used the number of points that fit in each separate half-unit residual band. A whole wider strip can instead be read as one **ordinary** 3-AP-free set after an integer shear. Separately, an exhaustive rank check gives $L_{64}\ge77$, improving the certified separated-packing window.

## Inverse capacity on any rank progression

Let $P=\{a,a+b,\ldots,a+(N-1)b\}$ be a progression of positive ranks. Under the stationary critical gap process in the earlier work, write $D_j=X_j-\sigma j$ and $B_j=\sigma j-L_j$. Let $\bar B$ be the average of $B_j$ on $P$. For every $T\ge0$ put
$$
L_N(T)=\lfloor(4T+1)(N-1)+2T\rfloor+1.
$$
Then the following inequality depends on the actual interval maximum, not a box relaxation:
$$
2\bar B\ \ge\ \int_0^\infty\left(1-\frac{r_3(L_N(T))}{N}\right)_+\,dT .
$$
In particular
$$
r_3\!\left(\left\lceil(16\bar B+1)N\right\rceil\right)\ge\lceil N/2\rceil .
$$

Indeed, on any one realization retain the indices $i$ with $|D_{a+bi}|\le T$. Choose an integer $Q$ such that $4T<Q+\sigma b\le4T+1$. The integers $Y_i=X_{a+bi}+Qi$ then lie in an interval of length at most $L_N(T)$, have distinct values, and are 3-AP-free: their rank term has slope $Q+\sigma b$, while a second difference of the retained residuals has magnitude at most $4T$. A 3-AP in the $Y_i$ would therefore require $i+i'=2i''$, which would be a forbidden equal-index midpoint in $X$. The integer $Q$ can even be negative, so the physical step $b$ does not cost additional carrier length. The fraction outside the strip is at least $(1-r_3(L_N(T))/N)_+$ on every realization. Integrate the tail bound at a uniform rank and use $\mathbb E|D_j|\le2B_j$. For the second inequality apply Markov at $T=4\bar B$ and use $L_N(4\bar B)\le\lceil(16\bar B+1)N\rceil$. The zero-budget case follows directly from $D_j=0$ almost surely on the selected ranks.

This supplements, rather than replaces, the previous half-unit packing bound: the integral can use any density drop of the actual $r_3$ over an expanded interval range. It does not identify that density drop or its sign under square/cube rescaling.

## Rank-64 lower certificate

Use the [previous exact minima through 63](https://github.com/eliottcassidy2000/each-problem/commit/931b7f5991f759e71c8c6a92b297e45e895e25d0). Superadditivity gives $L_{64}\ge74$. At span bounds 74,75,76 there are respectively 121,993; 1,134,859; and 8,712,040 visited nodes, all exhausted without a witness. The extra pruning relative to the original replay uses the known span bound after *every* earlier site, not just the suffix.

Replay: set $x_0=0$ and place $x_i$ in increasing order from $\max_{0\le j<i}(x_j+L_{i-j})$ through $s-L_{64-i}$ for tested span $s$. For this formula only, set the unproved $L_{64}$ to zero. Reject $y$ at rank $i$ if $y+x_{i-2d}=2x_{i-d}$ for any $1\le d\le\lfloor i/2\rfloor$. Count one node on entry to the recursive placement routine, including any terminal call. Every bound used is necessary on a literal consecutive sublist, so exhaustion proves $L_{64}\ge77$; this does not claim equality.

Hence $\sigma\ge77/63$ by the [dilation normalization](https://github.com/eliottcassidy2000/each-problem/commit/2aedd87140179a7c4cc0a4ab64442da576c4214b). The original rank transfer now yields
$$r_3(n^2+\lfloor 13n/64\rfloor-77)\le(n-1)r_3(n)$$
whenever the length is positive: use $m=n-1$, $L_m\ge77\lfloor m/64\rfloor$, and $\lfloor(n-1)/64\rfloor\ge(n-64)/64$. More asymptotically, for each fixed $\epsilon>0$ it holds with length $n^2+\lfloor(2/9-\epsilon)n\rfloor$ for all sufficiently large $n$, since $L_m/m\to\sigma$. This is an actual progression-specific bound but only in an $O(n)$ window around the square, not the [fixed-length asymptotic](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) or either signed power mean.

Three archive lenses: [typed cycle polynomial](https://github.com/eliottcassidy2000/math/commit/5df495d7c5d62b73d1af8147ab46c5303800c403) separates aggregate counts from named overlap; [translated AP phase chart](https://github.com/eliottcassidy2000/math/commit/3171a2f1e1b6621576e07b032f5067fa39ea2f50) motivates retaining the actual rank spacing even when it cancels from the new capacity; [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) likewise deletes a leading contribution only after tracking its cancellation at the literal witness.
