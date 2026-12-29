# S11: exactly white second moments can hide exponentially different source supports

Historical source [kind-pasteur S11](https://github.com/eliottcassidy2000/math/commit/e767e582eec43c79d2f5585a804bd80b600176c9) measures periodogram flatness and claims that the flattest predictor is provably best for compression. Its implementation drops the DC bin, removes zero-power bins, and takes geometric mean / arithmetic mean (constant signals specially return 1). We distinguish three separate mathematical quantities: sample periodogram flatness, expected second-order spectrum, and full Shannon entropy.

## Exact flat periodograms, very different one-site marginals

Let p>=19 be prime p≡3 mod4, and use a p-periodic binary signal. The single impulse I(x)=1[x=0] has all non-DC Fourier magnitudes equal to one. The quadratic-residue indicator P(x)=1[x is a nonzero square mod p] has all non-DC squared Fourier magnitudes equal to (p+1)/4. Both have spectral flatness exactly one by the historical statistic (in exact arithmetic, excluding any negligible numerical epsilon). Neither needs deletion of zero non-DC bins.

Proof for P: write P=(1+chi-delta_0)/2, where chi is the quadratic character with chi(0)=0. At nonzero frequency k, the transform is (-1+G_k)/2, G_k=sum_x chi(x) e^(2pi i kx/p). Multiplication by a unit gives G_k=chi(k)G_1; conjugation gives G_1 purely imaginary since chi(-1)=-1. Its squared magnitude is p: expanding the product and setting x=uy for y nonzero gives sum_u chi(u) sum_{y!=0} e^(2pi i k(u-1)y/p), equal p. Therefore |-1+G_k|^2=p+1.

Yet the empirical one-site entropy of I is h2(1/p)->0, while that of P is h2((p-1)/(2p))->1 bit. If one treats pixels as independent marginal symbols, their ideal lengths differ by nearly p bits although their exact flatness scores tie. This does not equate empirical one-site entropy to the entropy of a correlated source. In addition, the source's deletion of zero frequencies makes a pure alternating binary signal score one (the single remaining nonzero frequency is automatically flat); it mistakes a deterministic periodic structure for whiteness. A constant signal also scores one by explicit convention.

## Same full covariance, sharp logarithmic versus linear joint entropy

Take n=2^k-1 distinct named nonzero vectors a in F_2^k. Choose a uniform seed U in F_2^k, and set X_a=(-1)^(a·U). Every X_a is unbiased, and for a!=b the nonzero character a+b yields E[X_a X_b]=0. Thus mean zero and covariance I_n, exactly the same as n independent unbiased signs Y_a. Both have the same complete second-order spectrum in any fixed coordinate ordering, even after a Fourier transform. Yet
```
H(X)=k=log2(n+1),    H(Y)=n.
```
The seed U is recovered by the k unit-coordinate characters, so this is an exact entropy calculation. The same pairwise-independent X can be represented as byte pixels taking values 0 and 1; the covariance is then I_n/4 in both models. Uniformly random physical edge-sign assignments on a named graph also admit these two laws whenever its number of edges is n. Pairwise score correlations do not imply independent arc assignments.

The logarithmic value is optimal among **all** unbiased pairwise-independent sign sources with n coordinates. On their finite support with its actual probability weights, the n+1 functions 1,X_1,...,X_n are orthonormal in L^2. For an atom v of probability p_v, the normalized point indicator has norm one, and its n+1 squared projection coefficients are all p_v. Bessel's inequality gives (n+1)p_v<=1. Hence every positive atom has probability <=1/(n+1), so Shannon entropy >=log2(n+1). The character bank attains equidistribution on exactly n+1 atoms for n=2^k-1. Even the entire flat covariance matrix therefore permits the *maximum possible entropy gap* n-log2(n+1) from the independent fair source, at these dimensions.

This is a literal resource-budget obstruction to deducing compressibility from second moments. It applies to the source's general assertion about white noise but not to the expected likelihood profile of any specific physical Collatz orbit or prime sequence. For ideal source coding, a bijection on a finite source support preserves joint Shannon entropy, while factoring the model can change the cost of a restricted coder. One should add conditional entropies by the chain rule, not multiply entropies. No scalar spectral flatness can certify the optimal byte length of an unspecified backend.

## Source pipeline scope correction

Its global and blockwise LPC functions compute coefficients from the entire source or current source block but return only residuals. These maps have not been proved injective merely by naming them "predict" and "residualize": the needed fitted coefficients must be stored, or produced from strictly causal previously recovered data using matched arithmetic. This is distinct from [S9's explicit float32 wire mismatch](https://github.com/eliottcassidy2000/each-problem/commit/b3d1e7f80a6de5c989d216cbd6943750e2539500), which already applies when approximate coefficients are transmitted. The fixed raster/snake permutations, ordinary delta and XOR histories, and the byte zigzag convention itself are invertible under fixed known types. Selecting among 36 full composed methods requires an unambiguous mode read in addition to all fitted-model information.

## Connections

- [S8 multi-detuned counting dispatch](https://github.com/eliottcassidy2000/math/commit/edf048c85f1bad88836362660e26cc66e10afbc6): a counting certificate requires the full joint regime, not a marginal frequency.
- [S258 metagraph cycle-index computation](https://github.com/eliottcassidy2000/math/commit/f939bc2bc5cec26b2f15f37cf0717ab709d95824): symmetric aggregate statistics may be very cheap without determining the named object.
- [S11 forced-direction origin construction](https://github.com/eliottcassidy2000/math/commit/86f91a733b87605f2156567276827931fc575e0f): the explicit seed and map make equality a construction, not just a dimension count.
- [Lagrange's named harmonic incidence formula](https://github.com/eliottcassidy2000/each-problem/commit/663b79e9a992c28928a4b0a3d0c28c425854ab43) is a separate example where physical component marks matter beyond spectral averaging.
- [Root perspective concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md): named observation relationships, rather than an aggregate spectrum, decide exact recovery.

These finite algebraic extremizers challenge the source's spectral criterion, not the validity of Fourier analysis or the empirical performance of a matched predictor on a specified source. No general arithmetic dynamical conjecture is resolved.
