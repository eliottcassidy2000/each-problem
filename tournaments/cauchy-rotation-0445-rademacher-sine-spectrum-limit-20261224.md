# S66 transfer 445: the actual random circulant spectral law is Gaussian, not semicircular

Source [S66](https://github.com/eliottcassidy2000/math/commit/48e850df2e4ddb0a397332bde30510b2e6e646fa). The archived analogy compares the Paley spectrum with CUE/free semicircular laws and assumes Hamilton counts are a functional of spectral magnitudes. Here a precise three-way limit replaces that analogy.

For n odd, m=(n-1)/2, let S be the skew adjacency of a uniform random additive cyclic orientation, so independent Rademacher signs sigma_j select the chord directions. The normalized imaginary modes on representatives t=1,...,m are
 X_t = (2/sqrt n) sum_{j=1}^m sigma_j sin(2 pi jt/n).
The nontrivial adjacency eigenvalues are -1/2+i sqrt(n)/2 X_t, with conjugates for the opposite frequencies. The rows U_t of the sine matrix U above are exactly orthonormal, by finite geometric sums. Consequently sum_t X_t²=m identically (not just in expectation).

## Exact square covariance
For every t, E X_t²=1 and E X_t^4=3-6/n, because sum_j U_tj^4=3/n. For t!=s, sum_j U_tj² U_sj²=2/n. Wick expansion of independent centered signs gives
 E X_t² X_s² = 1-4/n,
 Cov(X_t²,X_s²)=-4/n,
 Var(X_t²)=2-6/n.
These identities hold for any odd n, not merely primes, since doubling and quadrupling nonzero residues does not make zero and t!=+/-s. Expand sin^4 or sin² sin² into cosines and use geometric sums. This is the exact finite negative covariance needed to conserve the total square energy.

## Limit law, with moment control
For every fixed real u the empirical characteristic function m^-1 sum_t exp(iu X_t) converges in L² to exp(-u²/2). Indeed each expectation is prod_j cos(u U_tj), whose logarithm is -u²/2+O_u(1/n) uniformly in t (max |U_tj|<=2/sqrt n, sum U_tj²=1). For two distinct modes the expectation of exp(iu X_t-iu X_s) is similarly exp(-u²)+O_u(1/n), since the rows are orthogonal. Thus the empirical variance is O_u(1/n). Tightness is deterministic from the second moment identity, so the empirical law converges weakly in probability to standard normal.

More strongly for every fixed even k the empirical kth moment converges in L² to (k-1)!!, and every odd moment to zero. For two distinct rows use the joint moment-cumulant expansion of the independent signs: blocks of size two give precisely independent Gaussian moments by orthogonality. Odd blocks vanish; a block of size r>=4 has cumulant bounded by a constant depending only on r times sum_j(2/sqrt n)^r = O_r(1/n). There are finitely many partitions for a fixed moment order. Thus each single-row or joint-row moment differs from the independent Gaussian prediction by O_k(1/n) uniformly, and the averaged variance again is O_k(1/n). This uses no random-matrix independence of the actual modes.

## Three distinct pictures
- Uniform random cyclic orientation: Gaussian empirical law for X_t and asymptotically fourth moment 3.
- Paley at primes p=3 mod4: X_t=+/-1 from the quadratic Gauss sum. To avoid dependence on frequency representatives, symmetrize by including both signs of every mode (all nonzero frequencies); the measure is exactly half delta_-1 plus half delta_+1. Its square-energy moment is 1 at every order.
- Interval: X_t=(2/sqrt n) Im sum_{j=1}^m exp(2pi i jt/n). The geometric sum bounds |X_t|<=2/(sqrt n |sin(pi t/n)|). For each epsilon>0 at most O(sqrt n/epsilon) of the t representatives have |X_t|>epsilon. Its empirical measure therefore tends weakly to delta_0 even though the second moment is identically 1: energy escapes through the few large low frequencies. No convergence of second moments to the limit mass is possible.

Thus the random, Paley, and interval pictures are genuinely different, and no free-convolution or semicircular assumption is needed. The random chord distribution does not prescribe H or establish an extremum; in particular higher-moment/overlap claims cannot replace the exact [packing-pair deficit](https://github.com/eliottcassidy2000/each-problem/commit/5b3f44a5324e89a3df9acf5d5303910badd00d94) and [rooted five-cycle failure](https://github.com/eliottcassidy2000/each-problem/commit/6851293d7088f488809a931a64573bb7f04fdc98).

Three archive lenses: [Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [folded Walsh dependence](https://github.com/eliottcassidy2000/math/commit/f093e3363eadf5ef3d3c98f0517e1b64a0390477), [rank-one closure correction](https://github.com/eliottcassidy2000/math/commit/3927613414678e71f12a3359d2e3f0e2f233adcf). Peer [rare-event gate](https://github.com/eliottcassidy2000/each-problem/commit/56f1edb5ebe9ab9a0f8af6b4127b5bc540635c5b) separates a common conditional register from local residual correlations. In the cyclic spectral setting the exact negative mode covariance instead arises from the conserved quadratic norm. No Hamilton-extremal or Chan-Pak result.
