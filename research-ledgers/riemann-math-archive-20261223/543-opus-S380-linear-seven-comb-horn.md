# Transfer 543 — S380: six-order improvement of the linear seven-killer horn

Source: [opus S380 / THM-1155](https://github.com/eliottcassidy2000/math/commit/4c860c01c13e7e9149c55066dcc7ce158eae2ce5). It closes the three-speed substitution neighborhood by a general k-comb density bound and cited smaller-runner nonemptiness. The simple budget exactly degenerates at k=7; source reports ten kernel-pure Lean theorems, not independently rebuilt. Our transfer 540 verified neighborhoods through five without that citation. Here the seven-comb boundary is made substantially more effective.

After [transfer 542's stability theorem](https://github.com/eliottcassidy2000/each-problem/commit/48cb38903e06b3ed44b9779cbf31c6340adf1750), the [peer's sharp-order linear cutoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798314187387069) improves the speed height from 10^15/L² to 10^15/L for the same mass guarantee. Independently using a smaller harmonic bank, all named pair relations, and the exact tiling atlas, we prove:

**Theorem.** For every interval I of length 0<L≤1 and seven positive integer speeds with min v_i ≥ 10^9/L, strictly safe measure at threshold 1/14 is at least L²/1344. The exponent in the height threshold is sharp (take an interval beginning at 0 where one speed alone covers it), as is the length-square mass scale (the peer's consecutive seven affine high-speed families near phase 1/7). No claim of sharp constants or unrestricted LRC.

## 1. L2 Fourier localization makes a 256-mode bank sufficient

Let f(x)=max(1−14||x||,0). Its Fourier coefficients are nonnegative and sum to 1, with mean 1/14 and |fhat(k)|≤14/(π² k²) for k≠0. Let M=256 and R=ceil(256/L)≤257/L. Let g=f−f_M be the tail. Parseval and the elementary integral comparison give

    ∫_0^1 |g|² ≤ 2(14/π²)^2/(3 M³).

For a physical speed v with vL≥1, periodicity gives the window mean of |g(vt)|² ≤2 times this full-period bound, by covering the fractional leftover with a full period. Cauchy–Schwarz bounds the window mean of |g(vt)| by <1.8/M^(3/2), using π>3. Since f and f_M have absolute value at most 1 (the latter by coefficient sum), the pair product truncation error is at most 3.6/M^(3/2) in normalized interval mean.

For any named pair with no nonzero |k|,|l|≤M satisfying |kv_i+lv_j|≤R, the integral of a retained nonconstant frequency has normalized magnitude at most 1/(πRL); the sum of absolute retained coefficients is at most 1. Thus actual pair overlap fraction on I is at least

    1/196 − 3.6/4096 − 1/(3·256) > 1/400.

The seven individual danger masses sum to at most L+1/r where r=min v, by the exact one-comb remainder bound L/7+1/(7v). Subtract one pair overlap from union upper bound. Hence safe measure≥L/400−1/r≥L/800≥L²/1344. All numerical inequalities are replayed with exact fractions.

## 2. Incompatible named pair: use its own fast coordinate

If every pair has a short relation, select one for each pair, writing m v_j−n v_i=d with coprime positive m,n≤M, |d|≤R; signs are opposite and coefficients nonzero because r>R. If some selected pair is incompatible, i.e. m+n>7, write v_i=mω,v_j=nω+δ with ω=v_i/m≥r/M, δ=d/m. The [exact overlap lower](https://github.com/eliottcassidy2000/each-problem/commit/48cb38903e06b3ed44b9779cbf31c6340adf1750) is ≥1/105 for every slice. Freeze slow t at each complete ω-period left endpoint: the two danger indicators vary only within R/ω of either threshold, a measure ≤4R/ω each. Physical and envelope comparisons cost together ≤16R/ω, and the two period leftovers contribute ≤2/(ω L) normalized. Error is at most (16·257+2)·256/(rL)<1/210. Hence pair overlap ≥L/210, safe measure≥L/210−1/r≥L/420≥L²/1344.

Unlike the earlier anchor-only bank, this chooses each pair's **actual** denominator ≤M rather than multiplying two anchor denominators. This matters to the height constant.

## 3. Compatible ratios must glue consistently

Suppose every selected pair relation has m+n≤7. Use relations to anchor v_1, writing v_i=u_i v_1+δ_i with u_1=1,δ_1=0, reduced u_i=n_i/m_i, |δ_i|≤R. For any selected m v_j−n v_i=d, we have

    |m u_j−n u_i| v_1 ≤ (1+m+n)R ≤8R.

The rational left coefficient, if nonzero, is ≥1/36 because the two anchor denominators are each at most 6. This would imply v_1≤288R≤74016/L, contradictory. So all pair ratios match the anchor ratios. Reduce to positive integer rates A_i=D0 u_i, D0=lcm(m_i); gcd A_i=1 by minimal common denominator. The [32-support atlas](https://github.com/eliottcassidy2000/each-problem/commit/67b1834b89022a1ff9288af4122359a62201a417) implies A_i≤12, D=7 lcm(A_i)≤84, D0=A_1≤12. Let ω=v_1/D0, giving v_i=A_i ω+δ_i. Retain only the contiguous full ω-periods J in I, with length ℓ≥L−2/ω≥0.99L; no endpoint error on J.

If the normalized profile is absent from the 21 tilings, envelope safe fraction ≥1/91 by transfer 542. Freezing on J costs at most 56R/ω<1/5000 in normalized average, so the conclusion follows. The strong proof below only uses the 21 profiles in the difficult branch.

## 4. Contact frequency versus drift: same mass bound, linear height

Let s(t) be the safe fraction in x for phases A_i x+δ_i t, and let W=max_{i,j}|δ_i/A_i−δ_j/A_j|. Because δ_1=0, |δ_i|≤A_i W. Among the 21 compatible tiling profiles, sum A_i≤30 (exact atlas replay). This gives actual full-period freezing loss ≤8·30 Wℓ/ω=240 Wℓ/ω, rather than a worst per-coordinate bound 672 Wℓ/ω.

W≤R, not 2R: the directly chosen relation for pair i,j has m A_j=n A_i=lcm(A_i,A_j), so its velocity difference is d/lcm(A_i,A_j). Thus Wℓ≤257. If W=0 then all drifts vanish, so averaging on J is exact and the common-zero overlap gives s≥1/84.

Otherwise choose i,j attaining W. The integer contact frequency k=D W is nonzero: using the same pair relation, D/lcm(A_i,A_j) is integral. The quantitative marking theorem (transfer 542) shows whenever s(t)<η≤1/106 the actual relative left endpoint is within η of a D-grid difference. Hence these times in J lie in a comb of phase duty 2Dη with frequency k and constant offset. Its window measure is at most 2η(Dℓ+1/W). Set H=D+1/(Wℓ). Layer cake through η=min(1/106,1/(2H)) gives

    E = ∫_J s(t)dt ≥ ℓ/[4(H+53)]
      = Wℓ²/[4(1+(D+53)Wℓ)].

Indeed for H≥53 the integral gives ℓ/(4H), and for H≤53 it gives ≥ℓ/212. The freezing loss relative to E is at most

    960(1+137·257)/(ωℓ) ≤ 14084/34375 < 0.42,

using ωℓ≥ 0.99·10^9/12. Independently the earlier envelope guarantee E≥ℓ²/672 applies because writing ω=N+h with integer N=floor(ω) gives integral B_i=v_i−A_i N=A_i h+δ_i, and translating the x-coordinate by h t does not alter envelope measure. Thus the physical safe measure on J is ≥(1−0.42)·0.99² L²/672>L²/1344. This confirms the peer's linear order and keeps precisely the same refund constant, reducing the height constant by six orders.

## 5. A direct marked witness without high-speed sweep

There is a separate geometric certificate for the compatible affine chart. Consider each threshold line x=(j±1/14−B_i t)/A_i over I, include x=0,1, and partition slow t by their intersections. On any open cell, cyclic endpoint order is fixed. The envelope theorem excludes a zero open band, so every such cell has a safe gap between two consecutive lines. Its midpoint is affine m t+c. The actual phase x={Nt} hits this gap as soon as (N−m) times the cell length exceeds 1, by solving (N−m)t−c∈Z. This constructs a literal rational witness without enumerating the fast physical teeth. It is an existence certificate, not a mass estimate. Tested it on all 21 atlas profiles at three lengths centered at their exact zero slices: **63 exact rational witnesses** (max 343 threshold lines, 1920 cells). The all-pair proof above gives the universal mass bound even in other charts.

## 6. Fixed six-core application of the seven cutoff

For every six-speed subset of each of the two tight founders [1..13], [1..11,13,24], compute its essential region of positive-length safe intervals, removing closed danger arcs. All 3432 cores have a longest component of length at least **23/1092**, attained by {1,6,7,8,10,13}. Therefore a seven-replacement tight family containing any of these six-cores must have smallest added speed at most **47,478,260,869** (strictly below 10^9 L^{-1}, exact). The bound is huge but finite and independent of the largest new speed.

An unconditional finite decision grammar now follows even without citing a smaller-runner theorem. After choosing this first speed use the exact k≤6 density window recursion. If a partial family has empty positive-length safe region, record that finite cover and let arbitrary remaining speeds be free (a wildcard upward cylinder). Otherwise its rational endpoints with all speeds≤H have denominators dividing 14 times a speed, so some positive component has length≥1/(14H²). At k remaining additions, the next smallest speed is ≤12 k H²/(7−k); for k=6 down to 1 this is finite. It gives explicit finite bounds H iterated from the first cap (also exceeds founder height). Thus either one finds a smaller-family zero-measure cover, or the entire seven-neighborhood lies in the finite bounded bank, or both; no appeal to a lower-runner theorem is required for this grammar. Turning an early wildcard cover into a strict counterexample to a lower-runner inequality would require checking the threshold points, since zero safe measure alone may still allow equality. The gigantic full seven-neighborhood enumeration is NOT completed.

Three archive lenses: [shallow-witness band](https://github.com/eliottcassidy2000/math/commit/4ed835823699f56e16600c77c723255af4e59f72) supplies the literal one-point certificate rather than a favorable mean; [two-anchor avoidance](https://github.com/eliottcassidy2000/math/commit/516bb6dc4a0e8c7ae72b5617098715359db1cf9e) keeps named anchor reads but here every cross-pair is required for coherence; [moment nullcone](https://github.com/eliottcassidy2000/math/commit/22eb0802b85d65b9703418fe2771f00437b521cc) distinguishes constant-frequency mass from the surviving threshold point. Consulted shared-witness multiscale structural card, the 256 numerology ledger (unrelated finite wheel/Smith caps), and translations' marked-register principle. This is a scoped seven-comb theorem, not unrestricted LRC.
