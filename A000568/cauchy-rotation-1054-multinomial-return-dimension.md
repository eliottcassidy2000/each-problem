# Higher-outcome score returns: dimension, not alphabet reciprocal

Chronological transfer 1054, [S20bb parameterized fibers](https://github.com/eliottcassidy2000/math/commit/fe2b9b250bb45008c7d9d2570e4f202f08493d8d). The proposed b-outcome return probability (1/b)_m/m! is not the usual collision probability of two independent b-outcome comparison histories. Here is the exact replacement and the first asymptotic correction.

Take two independent length-m words of outcomes 1,...,b, with strictly positive probabilities p_1,...,p_b summing to one. Read only the entire vector of outcome frequencies (counts), as an analogue of a marked score. Let C_m(p) be the probability those vectors agree. With d=b-1,
C_m(p)=sum_{a_1+...+a_b=m} (m!/(prod a_i!))² prod p_i^(2a_i).
Then, for each fixed positive p,
C_m(p) = [(4πm)^(b-1) prod p_i]^(-1/2) *
[1 + (sum_i 1/p_i - b² - 2b + 2)/(16m) + O_p(m^-2)].
For uniform outcomes this simplifies to
C_m = b^(b/2)/(4πm)^((b-1)/2) [1-(b-1)/(8m)+O_b(m^-2)].

Thus binary outcomes give precisely the Wallis probability, but ternary outcomes decay as 3sqrt(3)/(4πm), not m^(-2/3). The exponent is half the dimension of the actual conserved integer-count register. Ternary-to-quaternary gives exponents 1 to 3/2; a scalar aggregate instead may have dimension one regardless of alphabet size.

## Proof

Use torus Fourier coefficient extraction in b-1 variables, with t_b=0:
C_m(p)=(2π)^(-d)∫_{[-π,π]^d}|sum_i p_i exp(it_i)|^(2m)dt.
The modulus reaches 1 only at the origin on the torus: equality in the triangle inequality forces all phases identical, including t_b=0. Away from a small origin neighborhood compactness therefore gives exponentially small contributions.

Write u_i=t_i-sum_j p_j t_j and weighted moments M_j=sum_i p_i u_i^j. Near zero the logarithm of the squared characteristic function is
-M_2 + (M_4-3M_2²)/12 + O_p(||t||^6).
This is the ordinary fourth centered cumulant expansion (odd terms cancel in the squared modulus). After rescaling by sqrt(m) the leading density is proportional to exp(-M_2). The original d-coordinate matrix of M_2 is diag(p_1,...,p_d)-(p_i p_j)_{i,j<=d}, with determinant prod_i p_i by the determinant lemma. Gaussian integration gives the stated leading factor. The relative coefficient of 1/m is E(M_4-3M_2²)/12 under this Gaussian.

In the centered u-coordinate subspace sum p_i u_i=0, the covariance is
Cov(u_i,u_j)=(δ_ij/p_i - 1)/2.
This follows by scaling coordinates sqrt(p_i)u_i, yielding an isotropic Gaussian of variance 1/2 on the orthogonal complement of the vector (sqrt(p_i))_i. Hence
E M_4=(3/4)sum_i (1-p_i)²/p_i=(3/4)(sum_i 1/p_i-2b+1),
and M_2 has the law of half a chi-square of d degrees, so E M_2²=d(d+2)/4=(b²-1)/4. Substitution gives the exact coefficient. Taylor expansion on ||t||<=m^(-2/5), using a Gaussian integrable majorant for the rescaled terms, bounds the integrated remainder by O_p(m^-2); the annulus between that region and a fixed small neighborhood is exponentially small in m^(1/5). Thus the displayed expansion is rigorous for fixed positive p, not claimed uniform as some p_i→0 or b grows.

## A different physical realization really does give every Pochhammer parameter

For 0<a<1, choose a latent success probability X with beta(a,1-a) distribution. Conditional on X run independent Bernoulli trials with success probability X. Then the probability of m consecutive successes is exactly E[X^m]=(a)_m/m!, by beta integration. This is an exchangeable mixture of geometric survival rates, not an independent b-outcome count collision.

Moreover the distribution of X is uniquely determined by those survival probabilities: equality of all moments on [0,1] gives equality of integrals of polynomials and, by polynomial approximation, of every continuous function. For a=1 the degenerate X=1 works; for a>1, a first-step survival probability a>1 is impossible. A finite homogeneous state Markov chain has a rational survival generating function (matrix resolvent); (1-z)^(-a) is nonrational for 0<a<1, so no finite such hidden-state chain exactly implements all these survival probabilities. This distinguishes the analytic parameter from a fixed number of discrete alphabet symbols.

## Finite checks

Exact counts b^(2m)C_m for uniform b and m=1,...,5:
- b=2: 2,6,20,70,252.
- b=3: 3,15,93,639,4653.
- b=4: 4,28,256,2716,31504.
- b=5: 5,45,545,7885,127905.

Enumerated all count compositions through m=8 and b<=5; at m=50 direct stable multinomial summation gives m[C_m/leading-1] approximately -0.12484,-0.24874,-0.37103,-0.49105 respectively, consistent with the exact limiting coefficients -1/8,-1/4,-3/8,-1/2. These decimals are a check, not the proof.

## Crosswalk

- [Archive ternary Pollock comparison half-banks](https://github.com/eliottcassidy2000/math/commit/662aa540b5d2a96aab75e5c5f67a7d771828a774): define a physical ternary register before applying a return count; alphabet size alone is insufficient.
- [Archive pooled and shared-input ternary lattices](https://github.com/eliottcassidy2000/math/commit/7daa1135ece3488c14f5f09b28f9882d4df9d4a6): the rank of the integer register determines the Gaussian dimension.
- [Archive ternary cocycle comparison](https://github.com/eliottcassidy2000/math/commit/c4143ed5f3e254b70a5c9b3797147831f7790906): a shared input is not an independent multinomial draw.
- [Peer's exact parity law for perfect matching](https://github.com/eliottcassidy2000/each-problem/commit/cdaca702a463884ee5825820c7974a45b7015d76): lattice support can add a second saddle. The current positive-outcome collision integral has exactly one saddle; actual restrictions can change this.
- [Previous physical guard epsilon](https://github.com/eliottcassidy2000/each-problem/commit/d5cfc26eb6deec6a5d32bfa07a5e76ab840266d2): a calibrated probability parameter has a specified survival mechanism, not a universal law.

Next: characterize collisions of a genuine tournament-derived ternary comparison output when the outcomes share arcs, and retain the missing lattice constraints. No unrestricted proof of Hardy, Gilbreath or Chan–Pak.
