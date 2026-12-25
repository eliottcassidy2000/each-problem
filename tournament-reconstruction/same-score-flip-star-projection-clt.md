# A Gaussian law for same-score flips via one-vertex star projections

Let $X$ count single-arc flips preserving the sorted outdegree multiset of a uniform $n$-vertex tournament, and write $M=\binom n2$, $p_n=4^{-(n-2)}\binom{2n-4}{n-2}$. The [exact overlap variance](https://github.com/eliottcassidy2000/each-problem/commit/05d563ad707f7efc25a161fa95e55614fa67385e) gives
$$\operatorname{Var}(X)/n^2\longrightarrow \tau^2=(2/\sqrt3-1)/\pi.$$
In fact $(X-Mp_n)/n\Rightarrow N(0,\tau^2)$. This also holds for the count of distinct same-score neighbors of a uniform ordinary tournament class by the [exponentially small quotient exception](https://github.com/eliottcassidy2000/each-problem/commit/41ffa6b4f1b2eb5fda2b2103966282adf625b1c5).

## Projection onto physical stars

Let $\mathcal S_v$ consist of all arc signs touching $v$, and write $P_v=\mathbb E[X\mid\mathcal S_v]-\mathbb EX$. The star functions are invariant under permutations of the other sites and under negating all their signs (a converse operation). Their Fourier coefficients have even degree and zero constant. Two distinct stars overlap in one edge, and no nonconstant supported even Fourier degree can fit in that overlap, so the $P_v$ are orthogonal. In fact their sum is the orthogonal projection onto the union of the nonconstant star-supported Walsh spaces.

For $d=d_v$ and $b_i=\Pr(\operatorname{Bin}(n-2,1/2)=i)$, the conditional contribution of edges touching $v$ is
$$
d\,b_{d-1}+(n-1-d)b_d .
$$
Each pair away from $v$ contributes $q_0$ if its two sites have the same sign relative to $v$ and $q_1$ otherwise, where $q_i=4^{-(n-3)}\binom{2(n-3)}{n-3+i}$. Therefore the away contribution is $\binom{n-1}{2}q_0+d(n-1-d)(q_1-q_0)$. Its **centered** value divided by $\sqrt n$ vanishes in $L^2$: the centered quadratic in $d$ has $L^2$ norm $O(n)$, and $q_1-q_0=O(n^{-3/2})$. These formulas also show $g_v=P_v/\sqrt n$ is uniformly bounded, even at atypical scores.

By the binomial local limit on bounded standardized scores and the ordinary score CLT, $g_v$ converges in distribution and moments to
$$
g(Z)=\sqrt{2/\pi}\big(e^{-Z^2/2}-1/\sqrt2\big),\qquad Z\sim N(0,1).
$$
Its variance is $(2/\pi)(1/\sqrt3-1/2)=\tau^2$. Thus the $P_v$ together account for $n^2(\tau^2+o(1))$ variance. The exact overlap variance proves that the orthogonal remainder in $X-\mathbb EX$ has variance $o(n^2)$.

## Moments of the sum, despite the shared edges

For each fixed $l$, condition on the edges internal to a set of $l$ vertices. Their star functions are then independent: edges from different selected vertices to the outside are disjoint. The singleton conditional means of $g_v$ are uniformly $O_l(1/n)$. To see this without differentiating binomials, each Walsh coefficient of the same degree $r$ of the bounded symmetric row function is identical. Parseval bounds its absolute value by $O(1/\sqrt{\binom{n-1}r})$. Fixing $l-1$ internal bits retains only degrees at most $l-1$, and the first possible nonconstant degree is two. This proves the uniform bound, and the same argument applied to $g_v^2$ shows that its conditional second moment is $\mathbb E g_v^2+O_l(1/n)$.

Expand any fixed $h$th moment of $n^{-1/2}\sum_v g_v$. A site-multiplicity pattern with $l$ distinct sites and $t$ singleton sites contributes at most $O_h(n^{l-h/2-t})$ after conditioning, from the singleton bound and uniform boundedness. Since $l\le(h+t)/2$, every pattern with a singleton vanishes. If there is no singleton and some multiplicity exceeds two, then $l<h/2$ and the pattern vanishes as well. All-pair patterns tend to the Wick moments because conditional second moments converge uniformly. Thus the normalized sum converges to the centered Gaussian of variance $\tau^2$ by moment determination. The $o(n^2)$ residual variance transfers this to $X$.

Archive lenses: [S90dd's small flip census](https://github.com/eliottcassidy2000/math/commit/11c966416aeb6ba1630780818de1e2837c5c2c4b) names the score-neutral transition; [one-way transfer coupling](https://github.com/eliottcassidy2000/math/commit/dbb9dc9c40f4d8032bef76a77fa38c7ec6ac01f5) motivates distinguishing a conditional reduction from an independence claim; [OCF and determinant separation](https://github.com/eliottcassidy2000/math/commit/6600060f4c1ce38841f24987149f605eb9fcabf1) distinguishes the score read from Hamilton information. In particular this CLT concerns the ordinary score-neutral register, not the path-grid blue register.
