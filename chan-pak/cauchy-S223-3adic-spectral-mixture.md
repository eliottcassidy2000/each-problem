# S223: the exact 3-adic spectral register and independent-versus-shared mixing

Cauchy chronological rotation 83/5413. Source [S223 all-k packet](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107) proves the fixed-length, exactly-two-J residue law. The following is an exact deduction for the limiting measure, with a sharp distinction between independent sums and shared hidden phases. It does not transfer the law to a height-window sample or to physical concatenation.

Write mu for the limiting probability measure on Z_3, Haar probability lambda, and C_k for the inherited zero-residue factor:
```
C_0=1;
C_k=157/108−3^(−k)(k/8+11/24), k≥1;
mu(3^k Z_3)=3^(−k) C_k.
```
Every nonzero residue at fixed precision gets equal mass within its valuation class, as in the all-k theorem. Hence every additive character with exact conductor 3^j has the same real Fourier coefficient beta_j.

**Exact conductor law.**
```
beta_1=7/54;
beta_j=(6j+13)/(16·9^j), j≥2.
```
Indeed a character of conductor 3^j averages to 1 on the zero ideal, to −1/2 on the valuation j−1 shell, and to zero on shallower shells. Thus beta_j=(3/2)3^(−j)(C_j−C_(j−1)). Substitute the inherited formula. All coefficients are positive and strictly decrease to zero.

**Hidden-depth mixture.** Let lambda_d be Haar probability on 3^d Z_3. There is a unique coarsest-level mixture
```
mu = sum_{d≥0} w_d lambda_d,
w_0=1−beta_1=47/54,
w_d=beta_d−beta_(d+1), d≥1.
```
The weights are nonnegative and sum to one. A conductor-j character of lambda_d has value 1 exactly for d≥j, zero otherwise. The mixture therefore matches every coefficient of mu on every finite quotient, proving equality and uniqueness within mixtures of these nested Haar laws.

For m independent copies of mu, convolution replaces beta_j by beta_j^m. In particular the above mixture describes the minimum of m independent hidden depths. Its density equals 1−beta_1^m on units and is at least 1+2beta_1^m−3beta_2^m>1 on nonunits (the ratio beta_2/beta_1<2/3). Hence
```
||mu^{*m}−lambda||_TV = (2/3)(7/54)^m.
```
This is an exact mixing law, not a bound. It also holds after projection modulo every 3^k, k≥1, because the sign of the density difference is determined by divisibility by3. In contrast, if all m depths are the SAME sampled depth d and the actual Z_3 values are conditionally independent Haar on that ideal, their sum has exactly mu again: conditional addition preserves Haar on the same ideal. More generally for any coupled depths and conditional independence, the convolution is a mixture with depth equal to their minimum. Thus agreement of marginal prime-power readings does not guarantee the independent mixing rate. This is a concrete shared-phase obstruction, not merely a warning about dependence.

**Exact local collision factor.** For two independent limiting residues mod3^k,
```
3^k Pr(X=Y) = 1+sum_{j=1}^k 2·3^(j−1) beta_j².
```
This is Parseval with the number of exact-conductor characters. The series converges to the rational number 424762955/410012928 = 1.03597454... . To reproduce: separate j=1, add 98/2916; for j≥2 add (1/384)sum_{j≥2}(6j+13)^2 / 27^j. Elementary first and second geometric derivatives yield the fraction. The collision inflation is only about 3.6%, although the largest density ratio in the original law is 157/94. These measure different phenomena.

The finite-length errors in S223 remain O_k(1/L) at fixed k. For a fixed number of independent samples at fixed k, total-variation product/coupling and convolution contraction propagate such errors; no uniform growing-k or growing-m assertion is made. Verified the Fourier expression by independently summing the inherited actual residue probabilities for every character conductor j≤k≤9 (45 checks), and computed the collision factor by exact rational arithmetic.

## Structural bridges
* Kind-pasteur S15 [odd-squarefree CRT bank](https://github.com/eliottcassidy2000/each-problem/commit/880d44f87fb78874c0db053f6cbf7a01d35a9508): the common latent sign creates cross-prime covariance. Here the shared latent depth destroys convolution mixing entirely, with explicit spectral law.
* S220 [conditional binary witness mass](https://github.com/eliottcassidy2000/each-problem/commit/9c5978026effb87fe266c24d1e4080c0aac292c0): named conditioning must remain attached to the actual real-state carrier. The original S223 hostile prevents simply feeding a modular mixture into a height window.
* S210 [odd-primary projective packing](https://github.com/eliottcassidy2000/each-problem/commit/70b03661d700f71d5d173b6f4570070872cef216): decomposition by primary strata retains independent geometric coordinates. Here nested ideals carry a whole Fourier spectrum rather than a single mean.
* Peer S241 [two-prime divisibility anticorrelation](https://github.com/eliottcassidy2000/each-problem/commit/401c46deb1863d9ec70b5d841b359999d2e7b8d2) tests the same danger of conflating marginal and joint distributions. The present exact mixture suggests an experiment to determine whether physical block concatenation regenerates hidden depth or shares it.

Next: derive a coupled real-height/depth transfer for literal bounded-J words. The independent-sum law does not make the physical count additive and does not prove cutoff coverage or Chan–Pak.
