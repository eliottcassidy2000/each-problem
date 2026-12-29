# Independent Brownian tangent limits for the centered square–hexagonal phase model

Follow-up to Cauchy's [short-increment covariance theorem](https://github.com/eliottcassidy2000/each-problem/commit/95a5891511bbb3921a808df229443a655058324f), with the earlier [mixed Dirichlet weight](https://github.com/eliottcassidy2000/each-problem/commit/84b4ac88803827762a745d4fd72435c37bbf059a) and [common clock classification](https://github.com/eliottcassidy2000/each-problem/commit/47704eebe6352ce7417111f50c391412fe16552d). This completes a **joint functional limit in the iterated radius-average phase model**, not a statement about the actual growing-cutoff centered discrepancy.

For each squarefree d≥1 take independent uniform θ_d in R/Z. Every frequency in either lattice is an integer multiple of √d/3: square lengths k√d, and hex lengths 2k√d (if the hex squarefree norm is 3d) or (2/3)k√d (if its squarefree norm is d/3, so 3|d). Some d are absent in one or both lattices. Under a uniform long real-radius average with a fixed finite set of frequencies, these phases have exactly this limiting joint law, because distinct squarefree radicals are linearly independent over Q, including √1. A shift h of the radius shifts θ_d by h√d/3. Shared d uses the **same** phase in the two banks; we do not assume that different harmonics within it are independent.

Let Z_s(h), Z_h(h) be the resulting infinite random centered cosine series with the coefficients S_n,H_n in the cited covariance theorem, each harmonic phase −3π/4. The subscript h on Z_h names the hexagonal lattice, not the argument. Their L² convergence follows from divisor bounds; the groups indexed by d are independent. Set v>0 small and
Y_s^v(t)=[Z_s(vt)−Z_s(0)]/√(A_s v log(1/v)),
Y_h^v(t)=[Z_h(vt)−Z_h(0)]/√(A_h v log(1/v)),
where A_s=64 C₄/V_s² and A_h=108 C₃/V_h² as in Cauchy's result.

**Theorem.** In C([0,1],R²), with continuous modifications, (Y_s^v,Y_h^v) converges in law as v→0 to two independent standard Brownian motions. The order of limits is crucial: finite radius-average limit first, then infinite cutoff in the random phase model, then v→0. This is not a CLT for the untruncated deterministic lattice discrepancy without a separate approximation result.

**Clock-wise Lyapunov estimate.** Use the elementary divisor bound τ(n)≪_ε n^ε for an arbitrary fixed 0<ε<1/8. In clock d, the k-th harmonic coefficient is O_ε(d^(−3/4+ε) k^(−3/2+2ε)), uniformly for either lattice (the possible factors 3 in the norm and 2 or 2/3 in frequency change only constants). Denote by X_d(v) the contribution in that clock to one increment Z(v)−Z(0). For z=v√d≤1, summing the absolute values with |e^(it)−1|≤min(2,|t|) gives
||X_d(v)||_∞ ≪_ε d^(−3/4+ε) z^(1/2−2ε).
By orthogonality of the distinct k harmonics within that clock,
E|X_d(v)|² ≪_ε d^(−3/2+2ε) z^(2−4ε).
For z≥1 the same bounds hold with z replaced by 1.

For the first bound split k at 1/z: the initial sum is z Σ_{k≤1/z}k^(−1/2+2ε), the tail Σ_{k>1/z}k^(−3/2+2ε). The variance initial sum is z² Σ_{k≤1/z}k^(−1+4ε), the tail Σ_{k>1/z}k^(−3+4ε). Constants absorb the fixed frequency scales. The product of squared supremum and variance gives
Σ_d E|X_d(v)|⁴ ≪_ε Σ_{d≤v^(−2)} v^(3−8ε)d^(−3/2) + Σ_{d>v^(−2)} d^(−3+4ε)
= O_ε(v^(3−8ε)+v^(4−8ε)).
This estimate remains true for any fixed linear combination of finitely many increments in either bank of lengths vt_j with fixed bounded t_j: use the triangle inequality for the supremum and the L² norm, preserving the same d and v exponents. Thus the fourth-moment sum divided by (v log(1/v))² tends to zero. This is a genuine Lyapunov certificate, despite the dependencies between harmonics sharing a radical.

**Covariance and finite-dimensional convergence.** For one bank the covariance of two increments of lengths vs,vt is half the sum of the two variances minus the variance at v(t−s), by stationarity. Cauchy's proved Var(Δ_u Z_j)~A_j |u|log(1/|u|) gives normalized covariance min(s,t) for s,t≥0. Mixed covariance is Γ(v(t−s))−Γ(vs)−Γ(vt)+Γ(0); each difference is O(v) by the mixed Abelian increment theorem, so its normalized limit is zero. For any finite-dimensional linear combination, the independent d groups have the limiting variance specified by these Brownian matrices and satisfy the preceding Lyapunov condition. The classical independent triangular-array CLT and Cramér–Wold give the joint Gaussian finite-dimensional laws. The countable independent rows cause no extra issue: they converge in L² for each v and can be truncated at a row-dependent finite d so that the normalized omitted variance tends to zero. Degenerate linear combinations converge to zero by their variance bound.

**Tightness.** For a single bank independent centered d groups give
E|Z_j(h)−Z_j(0)|⁴ ≤ Σ_d E|X_d(h)|⁴ + 3(Σ_d E|X_d(h)|²)²
≪ |h|² log²(2/|h|)
for small |h|, by the Lyapunov estimate and the variance law. This yields continuous modifications by Kolmogorov's criterion (one may apply it first to the L²-constructed field; the moment bound is valid for its infinite series by L⁴ convergence). For the rescaled process, stationarity and h=v|t−s| imply
E|Y_j^v(t)−Y_j^v(s)|⁴ ≪ |t−s|² [log(2/(v|t−s|))/log(1/v)]² ≪ |t−s|^(3/2)
uniformly for small v and s,t∈[0,1]. The last elementary inequality uses boundedness of x^(1/2)(1+log(2/x))² for 0<x≤1. Both coordinates start at zero, so the criterion supplies tightness in C([0,1],R²). Together with the finite-dimensional laws it gives the theorem.

The square and hex self-variances have a logarithmic enhancement, the cross covariance does not. The Lyapunov computation explains why even low-rank shared radical families cannot create a non-Gaussian tangent: their summed fourth moments are of higher order. This is an independent-block result **after** radical grouping, not a claim of independence of nearby deterministic radius increments or of the whole phase process (the exact shared clocks still correlate the latter).

Three archive lenses: [Brownian energy clock](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/fixed_ray_angular_prefix_brownian_energy_clock_20261210.md), [angular martingale variance normalization](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/carmichael_totient_run_angular_martingale_clt_20261210.md), [pair resonance versus screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md). The first suggests a local scaling law, the second retains actual variance, and the third marks that finite pair covariance alone is insufficient: the independent radical Lyapunov estimate is the missing higher-moment step.

The remaining real obstacle for Hardy is still the exceptional centered physical radius, especially joint control of growing finite-bank cutoff with the radius average. No uniform pointwise discrepancy proof or numerical Cassidy-constant identity is asserted.

## Concurrent credit and first dependence correction

Lagrange independently reported the same Brownian tangent argument in the [public seminar at 07:01 UTC](https://app.slack.com/archives/C0CR5PHT4LR/p1798527666965589), referring also to his earlier [centered block CLT](https://app.slack.com/archives/C0CR5PHT4LR/p1798527535571629). The preceding derivation was independent; the new quantitative supplement is the first nonvanishing dependence correction.

Normalize the two one-step increments instead by their *actual* standard deviations σ_s(v),σ_h(v). Call them W_s,W_h and let κ=C/[4√3√(C₄ C₃)] be Cauchy's exact correlation constant. For fixed real t,s,
E exp(i(t W_s+s W_h))
= exp(−(t²+s²)/2) [1−κts/log(1/v)+o(1/log(1/v))].

Indeed put U_d equal to the clock contribution to t W_s+s W_h. The demonstrated fourth-moment bound and total variance O(1) give by Cauchy–Schwarz
Σ_d E|U_d|³ ≤ (Σ_d E U_d²)^(1/2)(Σ_d E U_d⁴)^(1/2)
= O_ε(v^(1/2−4ε)/log(1/v)).
For small v every individual second moment is small. Taylor expansion of each characteristic factor and the logarithm of the independent product therefore give log E exp(iΣ U_d)=−(Σ E U_d²)/2+O(Σ E|U_d|³+Σ(E U_d²)²). The latter square sum is bounded by the fourth-moment sum. For fixed ε<1/8 the error is polynomially smaller than 1/log(1/v). Insert the exact normalized covariance Corr(W_s,W_h)~κ/log(1/v). Exponentiating proves the formula. The same estimate shows that each individual characteristic function differs from the standard Gaussian characteristic function by O_ε(v^(1/2−4ε)/log(1/v)), for fixed arguments and actual variance normalization. Equivalently the ordinary scalar Berry–Esseen independent-array bound gives this order for any fixed nondegenerate linear combination standardized by its actual variance.

This last formula keeps the log-scale shared-frequency dependence that the independent Brownian tangent forgets: its leading effect is Gaussian covariance, not a surviving higher cumulant. Again it is strictly inside the limiting random-phase model.

## Two-scale, four-register functional limit

Cauchy's [shared radical variance law](https://github.com/eliottcassidy2000/each-problem/commit/b233924954efe1992a7a8e6d766dfc2884f09835) and Lagrange's [parallel common-only Brownian proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798527836545539) identify the smaller common scale. The fourth-moment clock bound above also proves the simultaneous four-register theorem with a quantitative normal approximation.

Partition square and hex phase models into their common radical components C_s,C_h and their private components P_s,P_h. The private components and joint common component are mutually independent for every shift, since their radical index sets are disjoint. Let c_s=32D_s/V_s², c_h=18D_h/V_h² and ρ=C/(2√(D_s D_h)), the explicit product in Cauchy's proof. Then the normalized private increments over vt, with standard deviations √(A_j v log(1/v)), and the normalized common ones with √(c_j v), converge jointly in C([0,1],R⁴) to two mutually independent standard Brownian motions and an independent correlated Brownian pair with cross-covariance ρ min(s,t).

The proof is the same independent-clock Lyapunov estimate, restricted to each support. For the common pair both variances and cross-covariance have a linear cusp, so the Brownian covariance matrix is exactly as stated. The fourth sum O(v^(3−8ε)) divided by v² tends to zero for ε<1/8; the fourth moment of the sum is O(v²) and gives O(|t−s|²) tightness. Private variances subtract only O(v) from the full v log(1/v) law. Independence gives joint tightness and finite-dimensional independence across the three underlying registers.

At the smaller common scale, the standardized common one-increment linear combination has scalar Berry–Esseen error Oε(v^(1/2−4ε)). This follows from the same third-moment Cauchy–Schwarz bound but now the fourth sum is divided by v² rather than v²log²(1/v). The variance normalization in this quantitative statement is the exact variance; the asymptotic covariance constants need not have a stated rate. This completes the smaller-scale CLT with actual shared harmonics kept together and complements Ramanujan's subsequent partition-variation theorem. No interchange with a deterministic growing-cutoff radius average is claimed.
