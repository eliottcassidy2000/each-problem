# Joint rare-event law for Type II hit counts in every cofactor lane

Fix the numerator (mge4), the [cofactor register](https://github.com/eliottcassidy2000/each-problem/blob/fda18c78d3fec76ea09bb97f8151da87388fd40e/erdos-242/type-ii-composite-cofactor-conditioned-miss-law.md), and a unit phase (bmod B). Use the same short bank of rows (Y=(sq+1)/mle K) with prime (q) above the fixed small cutoff. Let (H_s) count hit rows with cofactor (s), and let (lambda_s) be their total hit mass in the independent CRT model. A hit counts a row, not its potentially many divisor witnesses. For each (b,s) we have (lambda_sasymp_mlog^2 K), each Bernoulli probability (alpha_qle1/2), and (alpha_qll_{m,epsilon}q^{-1+epsilon}).

**Theorem.** For any fixed (A>0), sufficiently small (c=c(m,A)>0), and (K	oinfty) with (Kle exp(c(log X)^{1/6})), for every vector of integers (0le j_sle Alambda_s) the fraction of primes in ((X,2X]) in the chosen phase with (H_s=j_s) for all (s) is
```
(1+o(1)) product_s P_CRT(H_s=j_s).
```
The relative error is uniform in the displayed vector and phase. This extends the [large-window zero-hit transfer](https://github.com/eliottcassidy2000/math/blob/769d8d9105a3dd34dae3ef058f566180cabfe675/research/erdos_straus_composite_type_ii_miss_transfer_large_window_20261214.md) to nonzero specified counts, even exponentially rare ones. It is not an assertion about all Type II rows or all primes.

## Odds control neighboring probabilities

In one lane let (w_q=alpha_q/(1-alpha_q)). Its mass at (j) is its miss probability times (e_j(w)), the elementary symmetric function of order (j). This also applies after removing any one coordinate. With (j=O(lambda_s)), the sum of the (j) largest odds is (o(lambda_s)), uniformly: above any fixed finite set their sup is arbitrarily small, and the finite part is bounded. Also the sum of all odds after one deletion is at least (lambda_s-O(1)). The exact identity
```
j e_j(w) = sum_{|T|=j-1} (product_{q in T}w_q) sum_{q notin T} w_q
```
therefore gives (e_j/e_{j-1}gelambda_s/(2j)) throughout the given range for large (K). Consequently (P(H_s=j-1)/P(H_s=j)=O_A(1)) even after deleting a coordinate. By iteration, (e_jge(lambda_s/2)^j/j!). Together with the miss product (geexp(-2lambda_s)), this gives a joint probability lower bound (exp(-O_{m,A}(log^2 K))).

## Mark the required hits before truncation

For a realized vector of hit counts (h_s), write (J=sum j_s). If any (h_s<j_s), both bounds below are zero. Otherwise mark (j_s) of the hits in each lane. Multiply the ordinary order-(R) Bonferroni sums on the number (sum(h_s-j_s)) of remaining hits by (prod_sinom{h_s}{j_s}). Even and odd (R) give pointwise upper and lower bounds to the exact joint-count indicator. When expanded, the degree-(u) extra term is
```
sum_{u_s>=0, sum u_s=u} product_s binom(j_s+u_s,j_s) binom(h_s,j_s+u_s).
```
The expectation of the grade-(u) absolute term in the independent model is at most
```
(product_s lambda_s^j_s/j_s!) * (sum_s lambda_s)^u/u!.
```
That also bounds it times two in the nonnegative exceptional-character tilt of the uniform CRT measure. Choosing consecutive truncation depths near (R=C_{m,A}log^2(2K)) makes the first omitted grade smaller than the joint count probability by (o(1)), by Stirling and the lower bound above.

Each factorial-moment term involves at most (J+R+1=O_{m,A}(log^2 K)) prime coordinates. The moduli, weighted number of residue classes, and total sum of coefficients are bounded by (exp(O_{m,A}(log^3(2K)))). Apply the same [prime-in-progression estimate with its possible exceptional term](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B49458BB98CB2D9C93ACF3BB09B4B08D/S0010437X16007296a.pdf/dense_clusters_of_primes_in_subsets.pdf#page=11) and intersection-marginal transport as in the zero-hit proof. For (c) sufficiently small, the aggregate equidistribution error is exponentially small in (sqrt{log X}), negligible relatively. Dividing by the prime count in the fixed phase, these bounds match the actual count probabilities with the tilted model up to relative (o(1)).

## Exceptional character: a one-coordinate replacement

If a tilt is present, its conductor has a prime coordinate (q_*) outside the fixed cofactor register with (q_*	oinfty), exactly as in the miss proof. On (q_*) the local character has average zero, and integrating it over the hit subset has absolute value at most (alpha_{q_*}). On the miss subset its integral is the negative of that quantity.

In the affected lane, with (H') the count excluding (q_*), the perturbation is therefore bounded in absolute value by
```
alpha_q* [P(H'=j_s-1)+P(H'=j_s)].
```
The other lanes contribute their ordinary probabilities as a multiplicative bound, since their character factors have absolute value at most one. But (P(H_s=j_s)ge(1-alpha_{q_*})P(H'=j_s)), and the neighboring-mass bound just proved makes the displayed ratio (O_A(alpha_{q_*})=o(1)). For (j_s=0) take the negative count to have probability zero. This removes the tilt uniformly without deleting any row or assuming away the zero.

In particular the joint count law is asymptotically the CRT product in total variation (pick (A>1) and use Bernoulli concentration to exhaust the model mass). One also obtains the independent Gaussian limit for the lane counts centered by their (lambda_s) and scaled by their Bernoulli standard deviations. This says neither that every input prime has a hit nor that the true unrestricted first-hit distribution is the same.

As a finite check, the marked Bonferroni inequalities were verified pointwise for all pairs of counts (0le h_1,j_1le7), (0le h_2,j_2le6) and all truncation depths (0le Rle8) (28,224 checks).
