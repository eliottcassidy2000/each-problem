# Exact near-half clearance distribution for arbitrary translated integer patterns (S578o)

**Scope:** superlevel measure near 1/2 and eventual maxima of a fixed additive pattern. Not unrestricted LRC, not the sum-free conjecture. [Actual Oracle S578o](https://github.com/eliottcassidy2000/math/commit/d193daab723901194d817f0a58180b7a65ca21a8) and its script/output/reflection read. The translated AP retains its entire pair-sum energy while its three-term fold count vanishes. The general maximum theorem [S560o](https://github.com/eliottcassidy2000/each-problem/commit/729ea9d441c7f96306e74f5a4638ddad84801a4d), [AP exact high-clearance law](https://github.com/eliottcassidy2000/each-problem/commit/dffd6495d28cc6a7903cd37783d4212490278ea4) and [shifted AP safe-measure limit](https://github.com/eliottcassidy2000/each-problem/commit/6c70747d2bcd9a838dd70e37c7bd303c0adababc) distinguish maximum from mean. This extends all patterns to an exact entire near-half superlevel distribution, with no Bezout coefficient loss in the valid range.

Let A={0=w_1<...<w_k=D}, k≥2, all integer, and V=N+A, N>0 integer. Put g=gcd(A)>0, d=D/g, c0=gcd(N,g), q=g/c0, and define
\[
 \mu_N(\epsilon)=\operatorname{meas}\{t\in\mathbb R/\mathbb Z:\min_{v\in V}\|vt\|\ge 1/2-\epsilon\}.
\]
For 0<epsilon<1/4, 2 epsilon d<1, put R=epsilon(2N+D)/D and theta=0 when q even, 1/2 when q odd. Define
\[
 E_0(x)=\{x\}(1-\{x\}),\qquad E_{1/2}(x)=-\|x\|^2.
\]
Then the exact answer is
\[
 \boxed{\mu_N(\epsilon)=\frac{4g\epsilon^2}{D}
 +\frac{Dc_0}{qN(N+D)}[E_\theta(qR)-E_\theta(q\epsilon)]}.
\]
In particular the error from the quadratic limit is at most Dc0/[4qN(N+D)], O_A(N^{-2}) at every such epsilon. No structural information from the interiors beyond D,g occurs in this range.

## 1. Determinant no-wrap lemma (sharper peer audit)

For a safe time write y_i={ (N+w_i)t } in [1/2−epsilon,1/2+epsilon], and z_i=y_i−y_1. If k_i=w_i/g, the number k_i z_k−d z_i is integral, since the corresponding fractional phase differences are congruent to the speed differences times t and the coefficients cancel. Its magnitude is at most 2epsilon d: the coefficients of y_k,y_i,y_1 are k_i,−d,d−k_i with total zero and positive mass d. Under the stated strict bound it vanishes. Thus z_i=(w_i/D)z_k, exactly as real numbers. Setting h=z_k/D gives w_i(t−h) integral for every i; gcd implies t=j/g+h modulo one. Here |h|≤2epsilon/D<1/(2g), so the anchor j mod g is unique. Every phase is now an affine interpolation of the two actual endpoint phases. This improves the earlier Bezout norm tariff substantially.

The guard cannot be removed uniformly: normalized A={0,1,d} for odd d≥3, N=(d−1)/2, t=1/d. At epsilon=1/(2d) the endpoints have the same phase (d−1)/(2d), middle phase (d+1)/(2d), and the determinant obstruction has absolute value1. Yet g=1 and z_k=0, so the no-wrap anchor would incorrectly force t integral. Just above this threshold a real neighborhood of such times occurs. This shows sharpness of the strict guard as a uniform phase-reconstruction guarantee (not a claim on every individual pattern).

## 2. Exact interval ledger

For j=0,...,g−1 and p in Z put c=p+1/2−Nj/g. The two endpoint constraints require
\[
 h\in[(c-\epsilon)/N,(c+\epsilon)/N]\cap[(c-\epsilon)/(N+D),(c+\epsilon)/(N+D)].
\]
Here p is the common integer part after subtracting the anchor's integral offset w_i j/g. Conversely every such h fits all intermediate phases by convexity, and necessarily |h|≤2epsilon/D (difference between endpoint phases). So the anchor intervals are mutually disjoint (except harmless endpoints), and p is unique on each. The length of the intersection is
\[
 \frac{D}{N(N+D)}[(R-|c|)_+-(\epsilon-|c|)_+] .
\]
Indeed for |c|≤epsilon it is the narrower interval of width 2epsilon/(N+D); otherwise it is the triangle of width [epsilon(2N+D)−D|c|]_+/[N(N+D)].

Across j,p the c-grid is (l+theta)/q, l∈Z, each point exactly c0 times. For x≥0,
\[
 \sum_{l\in\mathbb Z}(x-|l|)_+=x^2+\{x\}(1-\{x\}),
 \quad \sum_{l\in\mathbb Z}(x-|l+1/2|)_+=x^2-\|x\|^2 .
\]
The first follows by summing a centered arithmetic triangle, the second using m=floor(x+1/2) and sum=2mx−m². After scaling by q, inserting the two tent sums into the length ledger proves the formula. The quadratic main term uses R²−epsilon²=4epsilon² N(N+D)/D². Each E ranges over an interval of width1/4 (one nonnegative, the other nonpositive), giving the sharper difference—not a sum of errors. When q even all speeds after dividing c0 are odd; when q odd the closest possible c is ±1/(2q).

## 3. Refined eventual maximum, component count and phase interpretation

If q even, exact M=1/2 at all g-anchor representatives with c=0 (there are c0 times), independent of N. If q odd, the smallest epsilon admitting an interval or singleton is epsilon0=D/[2q(2N+D)], provided epsilon0 meets the strict reconstruction guard. Under these conditions exact M=1/2−epsilon0, with 2c0 maximizing times given by the two c values ±1/(2q), each repeated c0. This recovers the earlier primitive theorem with a weaker sufficient regime: for d≥2, N > (D/2)(d/q−1); d=1 also impose epsilon0<1/4. The condition is sufficient (not necessary). The number of positive-length superlevel components is c0 times the number of lattice addresses |l+theta|<qR. Isolated points at equality count as additional weak-safe singleton components. This is an actual interval description, not independence of phases.

For fixed g,D the limit 4g epsilon²/D is exactly a quadratic of the high threshold. Its first correction is an explicitly bounded periodic Bernoulli lattice term, not a heuristic mixing error. Contrast [S577 sum-free AP measure at the native LRC threshold](https://github.com/eliottcassidy2000/each-problem/commit/6c70747d2bcd9a838dd70e37c7bd303c0adababc): that larger safe window probes many interior gap components and is a different regime. For a widely translated set, the three-term count is already zero, pair energy fixed, and the entire near-half law nevertheless changes with N and its gcd class at a precisely known scale.

## 4. Exact replay

Independently intersected every rational safe interval [(k+1/2−epsilon)/v,(k+1/2+epsilon)/v], k=0,...,v−1, speed by speed, with normalized BigInt numerator/denominator arithmetic and an ordered two-pointer intersection. Compared with the boxed rational formula in 2160 cases: patterns {0,1}, {0,1,6}, {0,2,3}, {0,3,5}, {0,4,7,11}, {0,6,10,15}, {0,7,12,19}, {0,11,17,29}; scales 1,2,3,5,8; N=1,2,5,7,12,25,50,101,209. First pass eps inverse denominators above the old Bezout-norm guard (1080 cases); second eps=1/(max(2d,4)+i), i=1,2,3, at the stronger bound (1080 cases, 638 positive measures).
For scaled offset {0,3s,5s}, N=101, epsilon=1/11:
- offsets 0,3,5: 388/58883
- offsets 0,6,10: 2/303
- offsets 0,9,15: 214/32219
- offsets 0,15,25: 52/7777
- offsets 0,24,40: 346/52217
Thus the determinant proof works even if the normalized pattern has no adjacent consecutive offsets. Independently audited the full proof and improved guard; exact finite checks are corroboration.

## 5. Archive connections

- [Unit-phase Bezout gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) is the previous marked phase lift; determinant price eliminates its coefficient norm here.
- [Closed rational Bernoulli density second moment](https://github.com/eliottcassidy2000/math/commit/ec53fa4cb08bd236cbc1adea97b052052b3e25bd): here the same quadratic periodic residue term is an exact finite-size correction, rather than a bound inferred from energy.
- [Screening versus exact Fourier pair-resonance kernel](https://github.com/eliottcassidy2000/math/commit/a204b5da02f9918beb40424a559392ccd2b9c43b): unlike the full low-threshold resonance energy, the high-clearance regime has just the two endpoint constraints.
- [Gauss's commensurate bundle peel](https://github.com/eliottcassidy2000/each-problem/commit/c4f50c415dac55736bac0c9528a0171760fee530) bounds actual connected unsafe components jointly; here near-half safe components of a translated pattern have an exact common-anchor width rather than a union-bound price.
