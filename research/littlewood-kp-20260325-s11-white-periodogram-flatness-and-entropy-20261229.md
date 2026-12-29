# March 25 S11 — exact white-noise periodogram flatness and the entropy distinction

Source [S11 close](https://github.com/eliottcassidy2000/math/commit/e767e582eec43c79d2f5585a804bd80b600176c9), [functional codec](https://github.com/eliottcassidy2000/math/blob/e767e582eec43c79d2f5585a804bd80b600176c9/04-computation/tic_functional.py), [saved experiment](https://github.com/eliottcassidy2000/math/blob/e767e582eec43c79d2f5585a804bd80b600176c9/05-knowledge/results/tic_functional.out). The archive reports natural residual flatness 0.524 as evidence of 48% untapped compression. The statistic has a different exact white-noise baseline.

## 1. Periodogram flatness of genuine white Gaussian noise

Let X_0,...,X_{n−1} be independent real N(0,σ²) samples, with n odd and m=(n−1)/2. Subtracting the empirical mean changes only the DC Fourier coefficient. The m positive non-DC Fourier powers of the real FFT are independent exponentials of mean nσ²: the real and imaginary coordinates are independent Gaussian linear combinations with variance nσ²/2, by orthogonality of sine and cosine at these frequencies. After dividing powers by nσ², let Y_i be iid Exp(1). The usual geometric/arithmetic flatness of the un-smoothed periodogram is

    F_m=(Π_i Y_i)^(1/m) / ((Σ_i Y_i)/m).

Its exact expectation and second moment are

    E F_m = Γ(1+1/m)^m,
    E F_m² = [m/(m+1)] Γ(1+2/m)^m.

Proof: normalize P_i=Y_i/ΣY_j. By the change of variables from exponential samples, P is uniform on the probability simplex (Dirichlet(1,...,1)), and F_m=m ΠP_i^(1/m). The simplex beta integral gives E ΠP_i^(a−1)=Γ(m)Γ(a)^m/Γ(ma). Set a=1+1/m then a=1+2/m. These exact formulas recover F_1=1 and are independent of σ². The law of large numbers applied to log Y and Y also yields convergence in probability

    F_m → exp(E log Y − log E Y)=e^(−γ)=0.56145948...

where γ is Euler's constant. The log-gamma expansion at 1 gives

    Var(F_m)=e^(−2γ)(ζ(2)−1)/m+O(m^−2).

Thus the statistic concentrates, around 0.56146 rather than 1. An even-length real FFT includes a single Nyquist power with the square-normal distribution instead of exponential; this one additional term does not alter either arithmetic or logarithmic mean in probability as n tends to infinity. The archive's 128×128 flattened image length is even.

The theoretical white spectrum is flat because *expected power* is identical across frequencies. The random raw periodogram itself is not constant. Averaging/smoothing independent spectra before taking the arithmetic/geometric ratio changes the model and the baseline. The source does no such smoothing. Its tiny logarithm epsilon is immaterial in the limit for fixed nonzero Gaussian variance and the unnormalized FFT powers (divide by nσ² first; the normalized epsilon tends to zero).

The archive's random image indeed has raw flatness 0.5661 and other predictor values near 0.56. Natural-image LPC8 gives 0.5240, not 48% missing compression. No percentage of achievable compression follows from that value. In particular white-noise finite-sample flatness substantially below one is expected even when no correlations remain.

## 2. Deleting zero bins destroys the usual flatness interpretation

The source discards exact zero power bins after removing DC, and gives constants flatness 1 by a separate branch. For an even-length alternating sequence 0,255,0,255,..., only the Nyquist Fourier power is nonzero after centering. The exact positive-bin ratio is 1, even though the full non-DC spectrum with its zero bins has geometric mean zero and positive arithmetic mean. This is an especially simple highly periodic sequence, not a white-noise realization. For a unit spike (one sample 1, all others 0), every non-DC Fourier power is exactly equal, so the true ratio is 1, but the deterministic spike has no source entropy at all if its position is fixed. Uniform random position gives only log₂ n bits, again with identical flatness in every record.

Second-order whiteness itself does not ensure independence: take the N=2^k named sites v of F₂^k and signals X_v=(-1)^(a·v+b) with a and b uniformly independent. Every X_v is centered with variance one, and E X_v X_w=0 for v≠w by the nontrivial linear character sum. Nevertheless the full signal is determined by k+1 bits; it has exactly k+1 bits of entropy because the complete word determines a,b. Independent fair signs have the same covariance matrix and N bits of entropy. Expected spectrum alone cannot distinguish these two sources, even in a finite exact model with no statistical estimation error. (An individual affine sign character need not have a flat periodogram in a chosen serial order.)

## 3. A valid entropy interpretation for true Gaussian covariance

If an n-dimensional jointly Gaussian vector has a positive definite stationary circulant covariance matrix with eigenvalues λ_i>0, its common coordinate variance is a=(Σλ_i)/n and geometric mean of eigenvalues is g=(Πλ_i)^(1/n). Its total correlation, defined as the sum of coordinate differential entropies minus the joint differential entropy, is exactly

    TC = (n/2) log₂(a/g) = −(n/2) log₂(g/a).

This follows from the Gaussian determinant entropy formula and constant diagonal variance. Thus true covariance flatness does quantify a specific information penalty in a specified Gaussian model: −½log₂(flatness) bits per coordinate. This is not 1−flatness as a percentage; and it is not the plug-in raw periodogram statistic of S11.

For ordinary discrete random vectors and a bijection T on the full source alphabet, H(T(X))=H(X) exactly. The chain rule is the **sum** of conditional entropies H(X_i|X_{<i}), not their product. Changing coordinates can help a constrained practical coder exploit structure, but cannot lower the true joint entropy of an unchanged source. For non-Gaussian sources, the covariance determinant does not determine joint entropy, as the affine-character example shows.

## 4. Source pipeline limitations

The source's global LPC and block-LPC fit coefficients from the input sequence or entire current block, then return residual bytes only. Even the S9 coefficient-width serialization defect is absent as observable metadata here because no coefficient bank is returned. Reordered shape, predictor mode, backend and adaptive block parameters would need a documented packet grammar and exact decoder, not only compressed lengths. This observation does not prove every fitted-LPC map is noninjective; it identifies a missing proof of inversion. The source's byte zigzag is in fact bijective under its choice of the +128 representative (0..254 even for nonnegative smaller values, odd1..253 for negative values, and +128 maps to255). Its XOR-with-previous transform is causal and reversible. Fixed reorderings are bijections. These true component facts do not justify the global claim that all predictor stages and the selected pipeline have an implemented inverse.

The archived 8/8 synthetic length comparisons add a ten-byte estimate; no decoder or precision/framing audit establishes universal lossless superiority. The table's raw vs predicted/residual columns correspond to successive minima over candidates and are not an additive causal attribution of gain to independent stages. Neither the 90% estimate nor a general 48% available saving is a proof.

## Connections

[S9 LPC precision and causal disk](https://github.com/eliottcassidy2000/each-problem/commit/7f9f51400efab8f7deaf6725051a2fb1f7b4214a) distinguishes exact coefficient transmission from fit quality; [S338 actual score entropy](https://github.com/eliottcassidy2000/each-problem/commit/90dfd8316277a71ff7529ea8b4221850452ce8b2) separates lower-degree structure from joint input redundancy; [S337 Farey walls](https://github.com/eliottcassidy2000/each-problem/commit/3052005c24f64333fb3a284de463441e13917fd0) retains the precise numerical decision classes. The archive's earlier [interval tournament spectral entropy threshold](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) similarly distinguishes a spectral tail from its physical marked information; here there is an explicit finite white-noise calibration. A proof of Hardy or Gilbreath based on spectral whiteness would need actual arithmetic control beyond second moments or observed flatness. No global conjecture follows from this finite countermodel.

Independent review PASS: pinned-source zero-bin behavior, Dirichlet expectation and e^−γ limit, exact affine-character covariance/entropy separation, and coefficient metadata omission. The second moment follows by the same simplex integral.
