# Quenched carry grade: total variation to the annealed law

Followup to [Littlewood's geometric carry clock](https://github.com/eliottcassidy2000/each-problem/blob/76bcb4072dcffb8535ee4f97eb08abc9f59e40c0/research/littlewood-odd-cycle-carry-mass-geometric-law-and-annealed-limit.md) and Hadamard's even-path Walsh contraction. The peer's almost-sure CLT is already stronger than merely convergence in probability. Here we compare the *whole discrete distribution*, not only its Gaussian scale.

For uniform labelled T, let p_T be the uniform uncolored odd-cycle packing grade distribution, q_n its annealed (packing-weighted) law. Then
```
E_T TV(p_T,q_n) = O(n^(-3/2) sqrt(log n)).
```
For each fixed numeral base b>=2 the same estimate holds for the actual entrance-column carry law relative to q_n convolved with the independent geometric delay of Littlewood (define an arbitrary law if there are no actual carries). Thus the full random-board law concentrates on a discrete deterministic reference law, with enough summability to give almost-sure TV convergence under any coupling across n. No unrestricted Hamilton spectrum assertion.

Proof: use Hadamard's exact all-degree formula and Walsh support cancellation (even-edge path forests only). Write Z_j(z)=E P_j(z)=j!2^-j h_j(z), q_n(z)=h_n(z)/h_n(1). For |z|=1 take the centered normalized polynomial
```
R_T(z) = P_T(z)/Z_n(1) - q_n(z) P_T(1)/Z_n(1).
```
Its constant Walsh coefficient is zero. For a forest of k edges in r even paths, the normalized coefficient of the first term, reading signs along the paths, is
```
2^r/(n)_k * sum_i C(r,i)(z-2)^i h_(n-k-i)(z) / [(n-k)_i h_n(1)].
```
This is exactly the peer's marked-singleton correction after converting from Z to h. For every |z|=1, |h_j(z)|<=h_j(1), because h_j is a positive grade polynomial. The peer's differential recurrence
```
(j+1)(h_(j+1)(z)-h_(j-1)(z))
 = 2h_j(z) - (2-z)h_(j-2)(z) - 2h_(j-1)(z)
```
holds identically in z. Since h_j(1) is comparable to (j+1)^(-1/2), it bounds the absolute even-height difference by C h_j(1)/j, *uniformly on the entire unit circle*, even where h_j(z) itself is tiny. For even k<=n/2, telescope to get |h_(n-k)(z)-h_n(z)|<=C(k/n) h_n(1). Also the i>=1 marked-singleton terms cost O(r/n) absolutely after normalization, since n-k-r>=n/4 and |z-2|<=3. Consequently the coefficient above equals
```
2^r/(n)_k * [q_n(z) + O(k/n)]
```
uniformly on |z|=1. Subtracting q_n(z) times the z=1 coefficient leaves O(2^r k/[n(n)_k]). The number of supports is (n)_(k+r) C(k/2-1,r-1)/(2^r r!), r<=k/2. Sum squares as in the peer's real-parameter proof: the k=2 term gives O(n^-3), later terms smaller. For k>n/2 use the positive u=1 coefficient magnitude bound for absolute values at all z and |q_n(z)|<=1; factorial tail is superpolynomial. Thus E|R_T(z)|²=O(n^-3) uniformly for |z|=1.

Integrate around the unit circle and use polynomial Parseval to get E Σ_j |[z^j]R_T|²=O(n^-3). On the good event P_T(1)/Z_n(1)>=1/2, p_T-q_n equals R_T times Z_n(1)/P_T(1). As Hadamard proved, bad-event probability O(n^-2) follows by fourth moment of the degree-two chaos and the O(n^-2) variance of the remaining tail. Restrict grades to j<=10 ln n and apply Cauchy–Schwarz, then expectation, giving O(n^-3/2 sqrt(log n)) total variation on this range. On the good event the expected discarded p_T tail is at most twice the q_n tail. By Littlewood's annealed asymptotic at a fixed real u=3/2 (or the same positive-coefficient convolution estimate there), the latter is O(n^(1/4) (3/2)^(-10 ln n))=O(n^-3). Bad event contributes O(n^-2) to expected TV. This proves the bound.

Finally on good boards Littlewood's deterministic digit-sum/P_T(1) error is superpolynomially small: numerator O_b(n log n), denominator >=Z_n(1)/2 ~ const*n!2^-n/sqrt n. On bad boards pay probability O(n^-2). Convolution contracts TV. The resulting expectations are summable; Markov and Borel–Cantelli give almost-sure TV convergence for any coupling. This strengthens the mode of convergence, not the limiting Gaussian itself.

Archive bridges: the [free gas packing dictionary](https://github.com/eliottcassidy2000/math/commit/dc2888165ea4b5068def5bb2cb65f213b0b196e9) motivates comparing entire measures; [reciprocal rapidity](https://github.com/eliottcassidy2000/math/commit/206b76381ad5a065446211de58dd78f744934327) keeps the normalized ratio distinct from individual masses; [fractional-base alias audit](https://github.com/eliottcassidy2000/math/commit/e91d7a5ea8ec637c87de85d5e5cb3d7b0ff1cfa6) distinguishes signed digits and actual carries.
