# Online fresh joint count bits in a rank-deficient comparison triple

Extend [weighted Fourier growing-residue law](https://github.com/eliottcassidy2000/each-problem/commit/4fe419d759d1ec1f2c1636f58a1e44e576f070f9) and [Lagrange's suffix splice](https://github.com/eliottcassidy2000/math/commit/62eb68dac2ebc6043bda51943cadca6e17347769). We keep the rank-deficient comparison (X,Y,X+Y) across many successive windows, not just one terminal count.

Fix uniform independent N-bit X,Y. Reveal their bits from low to high, and divide the input into consecutive nonoverlapping blocks of lengths l_j. In each block record the three increments of the shortcut odd-counts modulo an integer M_j. Then the joint law of these residue triples is within TV
    C Σ_j M_j^(3/2) [ l_j^(−1/4) + exp(−c l_j/M_j²) ]
of independent uniform triples (one each on (Z/M_j)^3).

The same statement holds as a sequential conditional approximation when the next window length and modulus are selected as measurable functions of the already revealed lower input prefixes, provided the sum of these costs is deterministically bounded. In that adaptive version the comparison experiment uses the same sequence of observed prefixes and choices and replaces the next recorded residue by a uniform triple *conditional on the prior prefix*. Future prefix evolution need not match after coupling fails; this is a bound for online next-register tests and predictable selections, not for independence given the entire future prefix.

## Why the estimate is uniform across every prior prefix

At time t, fixing the lower t bits of X,Y determines their current shortcut transforms as odd affine maps of the unread quotients U,V: A U+a, B V+b; the third is C(U+V)+c. Here A,B,C are powers of 3 and c incorporates their lower-bit addition carry. Conditional on that prefix, the next l_j bits of U,V are fresh independent uniform words.

The weighted Fourier proof remains valid uniformly for arbitrary odd slopes and integer offsets in these three row arguments. Indeed Fourier coefficients of a function composed with an odd affine permutation are permuted by the inverse odd slope and multiplied by a unit phase. This preserves odd-frequency mass, supremum and fourth energy. In the joint additive Fourier sum, the three odd-frequency arrays can be read at three different invertibly permuted frequency indices with phase factors; Cauchy–Schwarz gives the identical primitive correction bound. Even-frequency reduction retains the same slopes and offsets modulo the shorter word and the single-row multiplier (1+u)/2. Thus the uniform characteristic estimate, and consequently the mod-M TV bound, holds for every actual prefix, with constants independent of the three affine maps.

For deterministic windows, condition sequentially on the entire revealed prefixes. Each next register can be maximally coupled to an independent uniform triple with failure probability no more than its bound. By union bound and induction, the probability of any disagreement is no more than the sum; its marginal gives the claimed joint TV. The same conditional estimate justifies predictable adaptive selection: couple the next register against a fresh uniform triple conditional on whatever prior prefix was actually revealed, and sum failure probabilities along the selected windows. Do not condition retrospectively on the unrevealed upper bits.

## Polynomial renewal budget

For T=floor(N^α) windows of comparable length N/T and common M=floor(N^β) (use M≥2), the error tends to zero whenever
    5α + 6β < 1,     α≥0, β≥0.
Indeed the algebraic error is O(N^(5α/4+3β/2−1/4)); the exponential term tends to zero faster than any power because 1−α−2β>0 in this region. In particular with a fixed modulus (even M=2) the count parity triples form a long approximately independent renewal bank of N^(1/5−ε) successive blocks. With increasing M, the same formula prices the tradeoff between number of windows and binary bits per window. This is not claimed sharp.

This extends arbitrary fixed cells to a growing number of fresh finite count registers, in the comparison model only. The actual sparse-word polynomial-sampling theorem still restricts quantitative transfer from integer samples: a growing number of cells can violate its fixed subdivision and length hypotheses. No inference about independent trajectories, all powers or positive integer convergence follows.
