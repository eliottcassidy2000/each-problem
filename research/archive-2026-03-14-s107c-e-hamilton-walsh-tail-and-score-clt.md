# Transfer 293–295: a controlled Walsh tail and Gaussian score limit

Sources: [S107c, repeated structures](https://github.com/eliottcassidy2000/math/commit/e2ff65084e094a2cf4490ff3bf9ffbf8d5f73b05), [S107d, Krawtchouk projection](https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339) (the output stops during the computation), [S107e, independent-choice heuristics](https://github.com/eliottcassidy2000/math/commit/feed451d9d5f93c6f6ea6fb291ed3af025296211). The [even-block correction](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) already rejects the guessed energy formula. This note controls the entire tail and proves a limit law from that corrected formula. No claim of priority over probabilistic tournament work. [Janson's cited theorem](https://onlinelibrary.wiley.com/doi/10.1002/rsa.3240060209) concerns Hamilton cycles; here the statistic is directed Hamilton paths.

Let H count directed Hamilton paths in the uniform labelled random tournament, with independent fair signs on unordered pairs. Write Z=H/(n!/2^(n−1))−1 and E_j for its degree-j Walsh energy. For 1<=2k<n, put x=n−2k. The forest formula gives
`E_(2k)=(n)_(2k)^(-1) sum_c 2^c binom(k−1,c−1) binom(x,c)`.
As c<=k, Vandermonde bounds the numerator by 2^k binom(x+k−1,k). It follows that
`E_(2k) <= 2^k/[k! (n)_k] <= (4/n)^k/k!`.
Indeed (n−k−1)_k<=(n−k)_k. Odd levels vanish and levels >=n do not occur. Consequently the sum of all levels with k>=m is O_m(n^(-m)) for fixed m. This is an actual uniform tail, not a fixed-level expansion interpolated from small n.

The first four levels use the numerators 2(n−2), 2(n−4)^2, (4(n−6)^3+2(n−6))/3, and (2/3)n^4+O(n³), respectively. Expanding the four falling factorials gives
`Var(H)/E[H]^2 = 2/n − 14/(3n³) − 58/(3n⁴) + O(n^(-5))`.
In particular there is **no n^(-2) term**; the fixed level-two and level-four terms cancel there.

## Score sufficiency at fluctuation scale, not on named cards

Use the signed incidence matrix B of K_n, with the arc-bit vector X and the signed out-minus-in scores BX. With P the degree-two Walsh part,
`P = 1 − ||BX||²/[n(n−1)]`.
A pair of adjacent edges at v contributes when they form a two-edge path; in coordinates directed out of v the product sign is negative. This gives the identity, using the n(n−1) diagonal contribution for fair signs. In particular nE[(Z−P)²]=O(1/n).

For completeness replace the independent signs in F=sqrt(n/2)P, written as the off-diagonal polynomial `−sqrt(n/2)(X^T(B^TB−2I)X)/(n(n−1))`, by independent standard Gaussian variables one at a time. Conditioned on all other variables each replacement is F=A+X_e L_e. L_e is a linear combination of 2(n−2) centered independent inputs with coefficients of magnitude O(n^(-3/2)). Its second moment is O(n^(-2)), fourth moment O(n^(-4)), and third absolute moment O(n^(-3)) by Hölder. For any smooth function with bounded third derivative, Taylor at A cancels the first two moments. Across at most n²/2 replacements the expectation difference is O(1/n). In particular the characteristic functions have the same limit.

In the Gaussian model, BB^T=nI−J, so ||BX||² has distribution nχ²_(n−1). The correction for the off-diagonal polynomial is 2||X||²; its centered fluctuation multiplied by sqrt(n/2)/(n(n−1)) tends to zero in L² since there are n(n−1)/2 independent squares. The ordinary chi-square CLT therefore gives
`sqrt(n/2) (H/E[H] − 1) => N(0,1)`.
This is typical-board control only. It neither identifies the maximizing board nor contradicts the [peer's sharp deletion-moment distinction](https://github.com/eliottcassidy2000/each-problem/commit/3296942313686ca8690ea79e672b129076eb44d5): named deletion structure can vary even when a scalar carries the leading bulk fluctuation.

Three cross-topic sources: [score formula and finite corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) suggest the projection but not its tail; [Fourier–Toeplitz dual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47855-L47865) similarly makes a truncated spectral calculation useful only after the omitted portion is understood; [reverse-Markov max-gap read](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) illustrates the different burden of using a typical scalar to control an extremal event.
