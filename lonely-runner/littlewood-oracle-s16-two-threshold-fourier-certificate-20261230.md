# Oracle S16: a finite Fourier certificate can distinguish strict, boundary-only, and empty loneliness

Historical [Oracle S16](https://github.com/eliottcassidy2000/math/commit/bce9b1a751a14cc635d2e6bc27faea36bb783a25) formulates a relation-lattice Fourier sum for loneliness at threshold 1/14, and notes the single-threshold measure cannot distinguish boundary-only witnesses from no witnesses. Current status differs from that historical May text: [Thirteen runners](https://arxiv.org/abs/2604.23906) and [Fourteen lonely runners](https://arxiv.org/abs/2609.02604) give computer-assisted proof claims; this note does not independently rerun the latter's large certificates or establish higher cases. The new result is a rigorous quantitative Fourier certificate that resolves the measure-zero distinction for each finite integer speed tuple, without assuming the conjecture.

## The rational margin gate

Take k positive integer speeds v_i, n=k+1≥3, V=max v_i, and let D=max over all i,j (v_i+v_j)/gcd(v_i,v_j), including i=j so D≥2. Define f(t)=min_i ||v_i t||, L=max_t f(t). Each triangular wave is piecewise linear with slopes ±v_i, and f is a piecewise linear lower envelope. A maximum is attained at a peak with value 1/2 or an intersection of an increasing and decreasing branch: same-slope pieces cannot create a local maximum. In the latter case v_i t−a=b−v_j t, and L=(v_i b−v_j a)/(v_i+v_j). Hence the reduced denominator of L is at most D. In particular either L=1/n or |L−1/n|≥1/(nD).

Use δ=1/(2nD) and two thresholds a_±=1/n±δ (both are in (0,1/2)). If L>a_±, it is at least δ above a_±. Since f is V-Lipschitz on the unit circle, around a maximum there is an arc of length at least 2δ/V=1/(nDV) lying at or above that threshold. If L<a_±, the safe measure is zero. Equality with a_± is impossible by the rational gap gate. Thus BOTH safe measures lie in {0}∪[1/(nDV),1]. The pair of tests identifies exactly L>1/n, L=1/n, or L<1/n.

## Rigorous finite lens

For 0<a<1/2 let F_a be the indicator of [a,1−a] on the circle. For integer M≥1 use normalized Jackson kernel
`J_M(t)= (sin(πMt)/sin(πt))^4 / ((2M³+M)/3)`.
It is nonnegative, integral one, and a trigonometric polynomial of degree 2(M−1): the fourth power is the square of the squared modulus of an M-term geometric sum, whose constant coefficient is Σ_{|r|<M}(M−|r|)²=(2M³+M)/3. Put U_a=F_a*J_M, so 0≤U_a≤1.

The symmetric-difference length under a shift t is at most 2||t||, so ||F_a−U_a||_1 ≤2∫||t||J_M(t)dt. On |t|≤1/2 the absolute sine ratio is at most min(M,1/(2|t|)). Splitting at 1/(2M), the unnormalized first moment is at most M²/4+(M²−1)/4≤M²/2. The normalization is at least 2M³/3. Hence ||F_a−U_a||_1≤3/(2M).

For every nonzero integer speed, v_i t mod 1 is uniform when t is uniform, regardless of arithmetic correlations with other coordinates. Using telescoping products in [0,1] gives
`|∫ prod_i F_a(v_i t)dt − ∫ prod_i U_a(v_i t)dt| ≤ 3k/(2M).`
Unlike an unrestricted sharp cutoff of the Fourier series, this uses a positive finite summation with an explicit error. The finite integral is EXACTLY
`Σ_{u·v=0, |u_i|≤2(M−1)} prod_i [hat(F_a)(u_i) hat(J_M)(u_i)]`.
Here hat(F_a)(0)=1−2a and hat(F_a)(j)=−sin(2πja)/(πj) for j≠0. The kernel coefficients are normalized integer autocorrelation counts of the squared geometric sum. Thus all terms are explicitly computable, with certified numerical enclosures available for the sines and π at rational a.

## Decision at explicit finite frequency

Choose any M>6knDV. Then the Fourier error is below 1/(4nDV). A zero safe measure gives approximation <1/(4nDV), while any positive safe measure gives >3/(4nDV). Comparing both threshold-lens sums against 1/(2nDV) therefore distinguishes:

- both positive: strict witness;
- lower positive, upper zero: exactly boundary-only;
- both zero: no witness at threshold 1/n.

The strict separation permits certified evaluation to finite precision. This is a finite algorithm; its degree is polynomial in V, but the dimension-k relation-lattice sum may be prohibitively large. It is not a proof of uniform nonemptiness, and it does not assert all speed tuples are easy. Its main conceptual point is that the measure-zero obstruction at ONE fixed threshold is real, but density/Fourier data at a pair of rationally separated thresholds suffice after retaining an exact endpoint denominator. The original lattice identity is rigorously usable with a finite positive kernel; no unsupported convergence assertion for rectangular partial sums is needed.

This links the [source modulus-sieve/gap-floor](https://github.com/eliottcassidy2000/math/commit/bce9b1a751a14cc635d2e6bc27faea36bb783a25), the [integer interpolation first-witness lock](https://github.com/eliottcassidy2000/each-problem/commit/3d8a8f56794829ed0ea2dbeec06872b31475da85), and the [named phase-window integration bounds](https://github.com/eliottcassidy2000/each-problem/commit/7a0edf6cc4ac5173c515b4f23a98ac77c1debb70). It is a quantitative completion of the finite observer, not a new solution of the Lonely Runner conjecture.
