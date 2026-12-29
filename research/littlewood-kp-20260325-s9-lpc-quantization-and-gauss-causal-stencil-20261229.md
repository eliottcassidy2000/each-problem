# March 25 S9 — LPC precision witness and the causal Gauss-circle stencil

Source [S9 close](https://github.com/eliottcassidy2000/math/commit/a042a889a03373530cf6a076d4d68512371d0db6), [ultimate champion](https://github.com/eliottcassidy2000/math/blob/a042a889a03373530cf6a076d4d68512371d0db6/04-computation/tic_ultimate_champion.py), [saved 128-square results](https://github.com/eliottcassidy2000/math/blob/a042a889a03373530cf6a076d4d68512371d0db6/05-knowledge/results/tic_ultimate_champion.out). The source improves on S8 by transmitting fitted LPC and Wiener coefficients, but quantizes those *after* predicting.

## 1. A literal float-width rounding mismatch

The source's m_lpc computes residuals from double coefficients using round-to-nearest, then stores the coefficients as binary32. A natural decoder using those transmitted coefficients and the same round/clamp rule can produce a different pixel. The following 11-byte signal with order 4 is an exact witness:

    x = [194,224,212,224,229,167,41,44,104,216,99].

At sample index i=4 (zero-based) the source Levinson recurrence gives approximately

    [0.5695825471050069, −0.11577480532686442,
     −0.17722594620971588, 0.05750713737755074].

Its predicted value before rounding is 74.50000452249478, so it encodes x[4]−75=154. The stored float32 coefficients, interpreted exactly, are

    9556009/16777216, −15539031/134217728,
    −1486679/8388608, 15436955/268435456.

Applied to the same four earlier samples they predict 74.49999939650297, hence round to 74. Conditional on the earlier samples being reconstructed correctly, the decoder outputs 228 instead of 229. If an earlier sample already failed, losslessness has failed even sooner. This is a mismatch in the intended coefficient-based decoding rule, not an assertion that some unspecified alternative decoder was tested, since the archive supplies no such decoder.

For an exact numerical certificate, center using the integers y_i=11x_i−Σx_i. The autocorrelation vector at lags 0..4 is

    [6590716,3225516,533175,−1052302,−853733].

Solving the Toeplitz normal equations over Q gives the four coefficients

    423353996016832125541642414 /743270660536555122504189873
    −28684005342929923533077905 /247756886845518374168063291
    −43908948701170470435936858 /247756886845518374168063291
    42743367984178557271474333 /743270660536555122504189873.

The exact ideal predictor p satisfies

    p−149/2 = 6722875384210889319287/1486541321073110245008379746 >0.

The predictor p32 formed from the displayed binary32 coefficients satisfies

    p32−149/2 = −81/134217728 <0.

The independent double recurrence replay agrees with these strict signs; neither value is exactly a tie. The source residual stream is therefore not generally compatible with simply reading its coefficient bytes and reusing its documented arithmetic.

There is a straightforward repair: quantize coefficients *first*, then use their exact transmitted representatives in both encoder's prediction and decoder. An integer fixed-point coefficient bank, exact integer accumulation, and a specified tie-rounding convention suffice. When comparing any two coefficient sets in a byte predictor, the difference of the unrounded predictions is bounded by 255 Σ|w_j−w'_j|. If one prediction is farther than that from every half-integer rounding wall, the same rounded integer results; close walls are a separate register. Quantizing after residual encoding has no such general guarantee. The same issue applies to the Wiener branch's post-prediction binary32 serialization.

## 2. The exact Gauss-circle stencil

The Wiener routine constructs all integer offsets (dr,dc) with dr²+dc²≤R² and either dr<0 or dr=0,dc<0. Every nonzero lattice point of the disk is paired with its negative; exactly one point of each pair is causal in the raster ordering. Hence the number M(R) of actual coefficient channels for integer R≥0 is

    M(R)=(N(R)−1)/2
        =2R+2Σ_{j=1}^R floor(sqrt(R²−j²)),

where N(R) counts all integer lattice points in the closed centered disk. At R=3 the four causal rows have lengths 1,5,5,3, totaling **14**, not the advertised 19. This uses the actual code predicate, including the axis and excluding the center. The source stores 56 bytes of float32 weights for that radius.

If E(R)=N(R)−πR² is the ordinary circle-count discrepancy, the exact excess of causal coefficient count over the continuum half-disk baseline is

    M(R)−(πR²−1)/2 = E(R)/2.

This gives a literal Hardy/Gauss circle interpretation of a finite predictor parameter count, rather than an analogy between compression and geometric stretch. It does not supply a new discrepancy estimate or solve the Hardy–Littlewood target. Boundary pixels of a finite image may see fewer than M(R) actual values; the coefficient bank itself has the count above.

## 3. What optimal linear prediction actually means

For a nonzero finite real sequence y extended by zero outside its support, r_k=Σ_i y_i y_{i+k} is an exact autocorrelation. The Toeplitz matrix R_{ij}=r_{i−j} is the Gram matrix of shifts of the zero-extended sequence. Any finite collection of distinct shifts is linearly independent (e.g. compare earliest nonzero coordinates), hence R is positive definite. The normal equations solve

    min_w Σ_{i∈Z} (y_i−Σ_{j=1}^q w_j y_{i−j})²,

including the prediction tail beyond the original data. Autocorrelation Levinson elimination is an efficient solver of this specific problem. A finite observed-only regression objective has a different boundary Gram, so the equality of objectives must not be presumed.

A stationary process with true mean μ and centered covariance generally has optimal affine predictor μ+Σ_j w_j(x_{i−j}−μ), not Σ_j w_j x_{i−j}. The source fits centered correlations, then applies coefficients to uncentered samples with no intercept. Its Wiener branch also adds a ridge 10^-8 to the covariance matrix, so it solves a regularized linear objective, not an unqualified exact least-squares minimum. Neither squared-error minimum nor a smaller rounded residual statistic is itself an optimal compressed byte length.

There is a sharp two-dimensional countermodel to the claim that short one-dimensional raster LPC is an optimal two-dimensional linear predictor: let each column's value be one independent nonconstant random variable, repeated identically along that column. This is stationary on the infinite grid. For a finite rectangle of width w>q, a previous-q raster window always sees columns distinct from the current column, so those values are independent of the target. Its best mean-square predictor has error equal to the column-variable variance. A single north neighbor predicts every pixel below the first row perfectly. This remains true for centered variables and has nothing to do with the efficacy of a particular trained coefficient routine. Physical adjacency cannot be inferred from merely calling a 1D lag order four.

The saved 13/13 wins are synthetic 128×128 payload comparisons with estimated outer header, not a full tested lossless container. The backend identity is not serialized by bc, and the RowLPC and sorted-stream concerns from S8 remain separate. No universal PNG dominance or coefficient-decoder correctness follows.

## Connections

[S337 exact rational prediction chambers](https://github.com/eliottcassidy2000/each-problem/commit/3052005c24f64333fb3a284de463441e13917fd0) explain why rounding ties are genuine named walls; [S331 square and Euclidean shell counts](https://github.com/eliottcassidy2000/each-problem/commit/c4479a5208170969faee03b97bbb5c99f5339c17) distinguish shell occupation from full multiplicity, whereas this stencil counts every physical offset; [S8 fitted-row rank](https://github.com/eliottcassidy2000/each-problem/commit/e26deda5fe4225345fedecbe9e5712e4aac17608) prices the register missing from target-dependent models. The causal half-disk identity is an explicit discrete/continuous bridge of the sort suggested by the Cassidy constant discussion, not an inference of transcendence or Hardy's conjecture.

Independent review PASS: literal Levinson double replay, separate Bareiss determinant and Cramer-rule calculation of exact predictor margin, exact float32 fraction check, and the causal disk and Gram identities.
