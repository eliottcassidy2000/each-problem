# Two collision scales of the exact Hamilton–Walsh block numerator

This concerns the ensemble coefficient in [Hardy’s birthday-correction audit](https://github.com/eliottcassidy2000/each-problem/commit/139bdec9661d6adfef2a21d275d69520a6422b55), not an individual tournament. Let $A(m,k)=[z^k]((1+z)/(1-z))^m$. Sample an allocation of sizes summing to $k$ into $m$ positions, with two colors per nonzero size, uniformly over the $A(m,k)$ options. Let $N_j$ count positions of size $j$. These have the same multiplicity law as half-lengths in the normalized squared degree-$2k$ Walsh shell, by [the exact compressed-forest count](https://github.com/eliottcassidy2000/each-problem/commit/dae7669ef7dcc6ccc18f91ef5d5b9e96bb1fbdae): a multiplicity vector with $r$ nonempty blocks has weight proportional to $(m)_r2^r/\prod_jN_j!$.

**Coefficient law.** Uniformly for $1\le k\le C m^{2/3}$,
$$A(m,k)k!/(2m)^k=\exp(k^3/(12m^2))(1+O_C(k^{-1}+m^{-2/3})).$$

**Block law.** At $k/\sqrt m\to x>0$, $N_2$ tends to Poisson with mean $x^2/2$, with no larger blocks with high probability. At $k/m^{2/3}\to x>0$, $N_3$ tends to Poisson with mean $x^3/4$, $N_2/(k^2/(2m))\to1$ in probability, and there are no size-four or larger blocks with high probability. So the physical triple rate is three times the cubic exponent in the normalized coefficient. The fraction with any collision tends to one in the cubic window.

## Proof

Write $\log((1+z)/(1-z))=2\sum_{j\text{ odd}}z^j/j$. In the normalized coefficient, a multiplicity tuple $(r_j)_{j\ge3,\ j\text{ odd}}$ contributes $\prod_j\lambda_j^{r_j}/r_j!$ times $(k)_L/k^L$, with $\lambda_j=(2m/j)(k/(2m))^j$ and $L=\sum_jjr_j$. The factor is zero beyond $k$. The sum of all terms using an odd atom of size at least five is at most $e^{\lambda_3}(e^{\sum_{j\ge5}\lambda_j}-1)=O_C(m^{-2/3})$. For cubic-only tuples, replacing the falling-factorial factor by 1 loses at most $\sum_{r\ge0}\lambda_3^r(3r)(3r-1)/(2kr!)=O_C(1/k)$ by the union bound for repeated draws. The exponential that remains is $e^{\lambda_3}$.

Marking $r$ distinct positions of size $j$ gives $\mathbb E[(N_j)_r]=(m)_r 2^r A(m-r,k-jr)/A(m,k)$. For fixed $j,r$, the normalized coefficients at the shifted arguments have ratio tending to 1 by the first result. Thus the factorial moment is asymptotic to $(k^j/(2^{j-1}m^{j-1}))^r$. This gives the Poisson limits and, for cubic-window doubles, concentration by the first two moments. For all larger $j\ge J$ at once, the upper exponential estimate and the lower linear-atom term give $A(m-1,k-j)/A(m,k)\ll_C(k)_j/(2m)^j$. Summing the first moments yields $O_C(k^J/m^{J-1})$, which vanishes for $J=3$ in the square-root window and $J=4$ in the cubic window.

## Independent seven-site dyad check

On regular tournaments of order seven, the histogram of directed-triangle counts per arc determines the Hamilton count. The three histograms, in bins 1, 2, 3, are $(7,7,7)$, $(3,15,3)$, $(0,21,0)$ and give 175, 171, 189 respectively. Exact recurrence: enumerate the orientations of the 21 pairs (prune when any outdegree exceeds three), keep all final outdegrees three (2640 boards), and count paths by $D(\{i\},i)=1$, $D(S,j)=\sum_{i\in S-j:i\to j}D(S-j,i)$. This answers the first regular-order test for [the joint vertex register](https://github.com/eliottcassidy2000/each-problem/commit/9ed6bd1a72c4bdc39f0944e8bab53c0e8d71e9f4), not the arbitrary-order dyad question.

## Transfer boundaries

- In the [finite-Vmax error ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50672-L50685), event geometry cannot be replaced by its sufficiency graph. Here the omitted higher log atoms are individually charged before replacing the coefficient.
- The [Bernoulli and Euler-product comparisons](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63170-L63175) suggest linearizing a product before imposing fixed degree. An atom of log degree three need not be a physical triple.
- The [path-homology forbidden-pair ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67526-L67536) retains the number of intermediaries at each bad pair. Here marking actual occupied sizes with separate variables similarly retains distinctions erased in the scalar coefficient.

The [missed-interaction atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/hidden-mixed-direction) supplies the distinction between a scalar projection and the marked joint object. The next deterministic test is whether a corresponding block marker can be read under a fixed named score or H; this calculation makes no claim that it can.
