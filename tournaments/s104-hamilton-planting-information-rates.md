# S104 transfer: sharp information rates of uniformly Hamilton-planted tournaments

The [actual S104 review](https://github.com/eliottcassidy2000/math/commit/f04c992ef8fac99c48706fd4b7c5c2ae3a6e2541) correctly computes the exact 1/3 relative variance at n=3,4 but extrapolates it incorrectly. The later [uniform even-block Walsh-tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives the full relative variance 2/n−14/(3n³)−58/(3n⁴)+O(n^-5), together with the Gaussian fluctuation. Here it yields sharp rates of statistical distinguishability and score sufficiency, and contrasts directly with the [planted open-menu sign field's positive divergence floor](https://github.com/eliottcassidy2000/each-problem/commit/7d5378c63460060cf9e7363e6fb8fb51afb6f8e7).

## The two experiments

Let Q_n be uniform on all labeled tournaments. Let P_n sample a uniform permutation and force its n−1 consecutive edges to point along the path, sampling the other edges independently under Q_n. This is uniform Hamilton-path planting. The likelihood ratio is exactly
```
L = dP_n/dQ_n = H / [n!/2^(n−1)].
```
It is positive because every tournament has a Hamilton path. Write Z=L−1. The cited tail theorem gives E_Q Z=0, E_Q Z²=2/n+O(n^-3), sqrt(n/2) Z converges in law to the standard normal, and the even-level energies satisfy E_(2k)<= (4/n)^k/k!.

## Total variation, Hellinger and forward KL

Since sqrt(n) Z converges to N(0,2) AND its second moments converge to 2, its square is uniformly integrable. Therefore its first absolute moment tends to 2/sqrt(pi), yielding
```
sqrt(n) TV(P_n,Q_n) -> 1/sqrt(pi).
```
More generally for any divergence D_f=E_Q f(L), normalize f(1)=f'(1)=0 and suppose f''(1) exists with |f(x)|<=C(x−1)^2 on x>=0. Then f(1+Z)/Z²→f''(1)/2 in probability; multiplying by nZ² and using uniform integrability gives n D_f→f''(1). In particular:
```
n KL(P_n||Q_n) -> 1,
n Hellinger²(P_n,Q_n) -> 1/4,
n JS(P_n,Q_n) -> 1/4.
```
Here Hellinger²=(1/2)E_Q(sqrt(L)−1)^2, and JS is the equally weighted Jensen-Shannon divergence in nats. For KL use f(x)=x log x−x+1, bounded between zero and (x−1)^2 for x>=0. The Hellinger and JS generators have f''(1)=1/4, and satisfy the same quadratic boundedness. This is a direct consequence of first/second moment convergence, not a normal approximation applied to rare vanishing likelihoods.

## Reverse KL and fixed positive Rényi orders

The uniform Walsh tail also gives high moments needed at the small-likelihood boundary. Bonami's cube hypercontractive inequality, in its L2-to-Lp form for p>=2 with inverse noise on a polynomial's Fourier coefficients, gives
```
||Z||_p² <= sum_(k>=1) (p−1)^(2k) E_(2k)
          <= exp(4(p−1)²/n)−1 = O_p(1/n).
```
Indeed apply the usual noise operator at rho=1/sqrt(p−1) to the polynomial whose degree-d coefficients have been multiplied by rho^(−d); Parseval gives the displayed bound. Z has finite degree, so this is valid at every n, and for fixed p the constant does not depend on the omitted levels.

For reverse KL, write f(x)=−log x+x−1. On x>=1/2 the normalized generator is bounded by C(x−1)^2, so the same local limit applies after cutting off the lower tail. On L<1/2, 0<=−log L<=log(n!/2^(n−1))=O(n log n) by existence of a path, while Markov and the p=8 estimate give Q(L<1/2)=O(n^-4). Its contribution is o(1/n). Hence
```
n KL(Q_n||P_n) -> 1.
```
For every fixed alpha>0, alpha≠1, Taylor of x^alpha about one, together with arbitrary fixed Lp bounds, yields E_Q L^alpha = 1+alpha(alpha−1)/n+o(1/n). To justify the tails explicitly: on |Z|<=eta<1 use the second-order Taylor remainder bounded by a quantity tending to zero times Z² as eta→0; on |Z|>eta the function and its degree-two Taylor polynomial are bounded by C_alpha(1+|Z|^max(2,alpha)), whose tail expectation is o(1/n) using any fixed p>max(2,alpha) and the Lp estimate. Consequently the forward Rényi divergence D_alpha(P_n||Q_n)=(alpha−1)^(-1) log E_Q L^alpha satisfies n D_alpha→alpha. No assertion of reverse positive Rényi orders above one follows, since these require negative powers of L rather than merely log L.

## Sharp first-order score sufficiency

Let s be the vector of skew out-minus-in scores, and write
```
W=1−||s||²/[n(n−1)].
```
The cited theorem shows W is exactly the degree-two Walsh projection of Z and ||Z−W||²_2=O(n^-2). It follows that the single real observed quantity W retains the entire leading likelihood information. If Z_W=E_Q[Z|W], then
```
E_Q[(Z−Z_W)²] <= E_Q[(Z−W)²] = O(n^-2).
```
Thus the chi-square divergence lost by observing only W is O(n^-2); the TV lost is at most (1/2)||Z−Z_W||_1=O(1/n). In particular the simple score-square threshold W>0 attains the optimal TV up to O(1/n): the two tests {Z>0} and {W>0} differ in signed mass by at most E|Z−W|, because every point at which their decisions disagree satisfies |Z|<=|Z−W|.

There is also an exact planted score shift, not only a CLT. Orthogonality gives E_P W=E_Q[(1+Z)W]=E_Q W². The level-two energy from S104 and the cited corrected formula is 2(n−2)/(n(n−1)), so
```
E_P ||s||² = n(n−1)−2(n−2).
```
The shift is order n while the ordinary score-square fluctuation is order n^1.5, consistent with the shrinking TV.

This sharply contrasts with planting in the open half-turn menu, where even just two mode projections have a nonzero limiting TV lower bound and the full chi-square liminf is at least .512045. Identical Hamilton mean in two different base ensembles does not imply identical likelihood information or the same normalized variance. No deterministic extremum, full open-menu high-degree limit, or unrestricted Hamilton-count assertion follows.
