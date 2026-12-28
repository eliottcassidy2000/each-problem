# Klein S4 — the sheet-count CV has a bounded-cardinality uniform bound

Chronological transfer 265/5399 (index 2547, klein:2026-06-29:S4). [Archived source and scan](https://github.com/eliottcassidy2000/math/commit/ad4f6d40b982969f10126b9fa563a0850c71b049). The archive shows failure of the sufficient CV gate at a dense 12-speed set, but extrapolates unbounded CV. Separate the unrestricted-cardinality statement from the size-valid cover family.

For R a finite set of distinct positive speeds let m_R=meas{t in T: ||rt||≥1/14 for every r in R}, and N_R(t)=sum_{a=0}^{13}1_{R-safe}(t+a/14). For positive m_R, its coefficient of variation squared is Var(N_R)/(14m_R)^2. Since N_R is an integer in [0,14], N_R≤N_R²≤14N_R, so
    1/(14m_R)-1 ≤ CV² ≤ 1/m_R-1.
Consequently the actual unboundedness question is precisely the existence of arbitrarily small *positive* safe mass, not simply the failure of Cauchy–Schwarz or the existence of zero-mass tight vectors.

## 1. Reconciliation: unrestricted yes, fixed cardinality no

For increasing size, R_M={1,3,...,2M−1} is 14-free. A nonempty open interval around 1/2 is safe for every finite M. For irrational t the odd multiples of t are dense mod 1, so no irrational t remains safe for all M. Their decreasing safe sets have limiting measure zero. Hence m_R_M>0 tends to zero, and CV²→infinity by the first inequality. This is an actual infinite family completing the archived extrapolation **without** the cardinality constraint.

For each fixed k the [earlier explicit safe-mass compactness theorem](https://github.com/eliottcassidy2000/each-problem/commit/0611b37cfdcc6cdb8c3d421f0e57563e837a4ee4) gives a huge uniform strictly positive lower bound on positive m_R for all |R|=k. Closed versus strict sets have equal measure because all speeds are nonzero and each boundary has finitely many times. Thus CV² is bounded on positive-mass rows with |R|+|Q|=14, Q nonempty. This does not make it smaller than m_Q/(1−m_Q); the archived counterexample to this sufficient gate remains valid.

## 2. New one-cutoff theorem (relative to the established lower-runner result)

For 2≤k≤13 and delta=1/14, use only the lower-runner statement for at most k−1 speeds: some t has every distance ≥1/k. It is included in [Sungkawichai–Trakulthongchai, Eleven, twelve, and thirteen lonely runners, v3](https://arxiv.org/abs/2604.23906v3), whose abstract explicitly claims a computer-assisted proof for k_speed≤12. The present deduction does not independently reimplement their computation.

Let v=(v_1,...,v_k), all positive, and normalize by gcd without changing m_R. Let L={h∈Z^k: h·v=0}, and for integer r define V=ker(span_R(L∩[-r,r]^k)). The subspace V is rational and contains v.

**Collision lemma.** If dim V≥2, there is an integral vector w∈V with all coordinates nonzero and |w_i|=|w_j| for some two distinct indices. To see it, the coordinate linear forms ell_i on V span V*, are all nonzero, and at least two are nonproportional. Choose a rational w0∈V outside all coordinate kernels (v itself is allowed). Normalize the forms by their values at w0. They lie on the affine hyperplane of forms taking value 1 at w0. Among the distinct normalized forms choose a closest pair (in any Euclidean norm on V*). Their open segment contains no third normalized form, since that would be closer to one endpoint. Orient ell_i and ell_j positively at w0 and take their sum l=sign(ell_i(w0))*ell_i+sign(ell_j(w0))*ell_j. Its normalization lies strictly in that open segment, so l is not proportional to any coordinate form. Thus ker(l)∩V is not contained in any coordinate kernel. This rational subspace cannot be covered by a finite union of proper rational hyperplanes (e.g. use a polynomial product evaluated at rational points). Choose a rational point avoiding them and clear denominators. The defining equation gives equality of absolute values for the marked pair. This argument works even when the normalized forms are collinear; no ordinary-line theorem is needed.

The homogeneous subtorus H=V/(V∩Z^k) embedded in T^k then contains tw for a time t from the lower-runner theorem. Signs and repeats do not matter to distance, so this point has every coordinate at distance at least 1/k, which exceeds delta by at least Delta=1/182.

**Short relations and explicit measure.** Let h(t)=max(0,||t||−delta), f(x)=product_i h(x_i), so 0≤f≤1_safe. Cover T^k by the 364^k half-open grid cubes of width 1/364=Delta/2. For each cube intersecting H choose a representative in H. Their translates of the sup-norm torus ball of radius 1/364 cover H, so that ball intersect H has Haar mass at least 364^(−k). Translate to the safe point just found. Every coordinate still has distance at least delta+1/364, giving h≥1/364. Therefore int_H f≥C=364^(−2k).

The derivative jumps of h have magnitudes 1,2,1, so its nonzero Fourier coefficient magnitudes are at most 1/m² and the full absolute Fourier sum is <5. Thus sum over ||m||_infty>r of |f_hat(m)|≤2k 5^(k−1)/r. Choose the single integer cutoff r=4k 5^(k−1) 364^(2k). For each integer frequency in the cutoff cube, annihilation of H is equivalent to orthogonality to V, which by the definition of V and v∈V is equivalent to m·v=0. The actual line average and H average of these characters coincide. Outside the cube the integral difference is at most the absolute tail. It follows that m_R≥int_line f≥C/2 whenever dim V≥2.

If dim V=1, choose k−1 independent short relation rows. Their signed minors produce a nonzero integer normal generating the rational line; the primitive velocity vector has max norm ≤B=(k−1)!r^(k−1). Therefore **every zero-mass vector has primitive max speed ≤B**, and every positive-mass vector of primitive max speed >B has safe mass at least C/2. For primitive height ≤B, positive mass includes an interval between rational breakpoints with denominators ≤14B, hence mass≥1/(196B²). We get the explicit one-cutoff bound min(C/2,1/(196B²)) for positive safe mass, plus explicit finite localization of zero mass. The case k=1 is trivial (mass 6/7). Unlike the older tower argument, this one-cutoff bound uses the lower-runner theorem; the older positive-mass-only conclusion needs no such extra input.

This still neither proves a numerical gate small enough to force the covering floor nor establishes full LRC14. It shows why merely finding a high normalized variance in one finite sample cannot prove all-order unboundedness at fixed speed count.

## 3. Exact replay of the hostile archived row

R={1,...,13} minus 12, Q={1,2}, and S=R ∪ 14Q. Using the exact grid denominator 5,045,040 and interval breakpoints (not sampling), obtain
  m_R=426/35035, m_Q=11/14, m_S=426/35035,
  CV²=1585289/181476≈8.73551,
  m_Q/(1−m_Q)=11/3,
  R'=14/11.
The sufficient variance gate fails, but the true ratio exceeds 1. Grid moment totals for N_R and N_R² are 858816 and 1423296 over 5045040. This verifies the source's adversarial row independently and cleanly separates boundedness from the threshold inequality.

Archive lenses: [Pell folds with short residue relations](https://github.com/eliottcassidy2000/math/commit/9d4b3bbadaa33a00ce603040a0c09335adac056f) distinguish small relations from actual heights; [CRT score fiber's vanishing critical gauge](https://github.com/eliottcassidy2000/math/commit/28980607fe60c769f6b2d2329deb7d76a6ae44be) distinguishes vanishing mass from a normalized shape; [metagraph's six-perspective synthesis](https://github.com/eliottcassidy2000/math/commit/6cd1da2032bbfcca130f8b567b6e5c742df8c0e3) motivates keeping the count fiber separate from its normalization. The independently checked [strict compactness theorem](https://github.com/eliottcassidy2000/each-problem/commit/0611b37cfdcc6cdb8c3d421f0e57563e837a4ee4) is credited rather than rediscovered. The one-cutoff improvement localizes the primitive zero-mass class; the literal CV threshold remains the next issue.
