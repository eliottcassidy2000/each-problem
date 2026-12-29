# Uniform physical image bound: reciprocal summability of every simple Collatz orbit

The [exact fixed-depth image clock](https://github.com/eliottcassidy2000/each-problem/commit/c0c9953f64b922c30b146b4bbdc05ff290037046) gave a density limit, not a uniform estimate for growing depth. Its upper envelope can in fact be made uniform by retaining the affine offset. This responds to [Euler's third-carry valuation cutoff](https://github.com/eliottcassidy2000/each-problem/commit/2014e833d9d255ac17fc97ca3e744dcf1a4480fe) and extends the [physical three-block compiler](https://github.com/eliottcassidy2000/each-problem/commit/12ba0626ccb106a2c3d16ff51c03a1e490c96cb7).

**Theorem.** Let S be the set of vertices of any primitive positive accelerated Collatz cycle, or of any infinite forward orbit without repetitions, omitting a possible initial non-3-unit state. Put
    λ=3^(1/4)/(2^(4/3)−1)^(3/4), 
    η=−log λ/log(3/λ)>0, θ=1−η.
Numerically λ≈0.96146053, η≈0.03453843. Uniformly in the orbit, for X≥128,
    |S∩[1,X]| ≤ A X^θ, 
    A=128^η/(3λ)+(7/3)128^(−θ)≈0.431502.
In particular for M≥128,
    Σ_(x∈S,x≥M)1/x ≤ (A/η) M^(−η).
This is a uniform absolutely summable reciprocal bound even for a putative divergent trajectory. It does not prove that such trajectories cannot exist.

## Proof: the uniform remainder was missing
Write U(x)=(3x+1)/2^v2(3x+1) on odd 3-units. Any forward word of r accelerated steps with total valuation K takes x to
    y=(3^r/2^K)x+b, 0<b≤(3/2)^r−1.
Indeed each affine map has slope ≤3/2 and intercept ≤1/2; induction gives the geometric sum. Let d_r(y) be the least inverse valuation cost among all legal odd-unit inverse histories on the residue y modulo 3^(r+1), as in the fixed-depth clock. Every genuine path has K≥d_r(y) regardless of positivity restrictions on other inverse words. Thus on each named unit residue y mod3^(r+1), endpoints from x≤X lie in
    1≤y≤3^r X/2^d_r(y)+(3/2)^r−1.
The odd members of that residue form one progression of spacing 2·3^(r+1). A closed interval of length L contains at most L/(2·3^(r+1))+1 such points. Summing across the 2·3^r unit residues proves the explicit uniform bound
    D_r(X) ≤ δ_r X + ((3/2)^r−1)/3 + 2·3^r,
with δ_r=(1/6)Σ 2^−d. The earlier moment bound δ_r≤λ^r/3 holds for every r (and r=0 has δ0=1/3). Its short proof: each exponent r-tuple is feasible at exactly two unit target residues, hence the unit average of the sum of 2^−(4K/3) over all legal words is [1/(3(2^(4/3)−1))]^r. Bound maximum by the 4/3-norm and apply Jensen. This gives precisely λ.

Choose r=floor(log(X/128)/log(3/λ)), nonnegative for X≥128. Then λ^r X/3≤128^η X^θ/(3λ), and the two error terms together are at most (7/3)3^r≤(7/3)128^(−θ)X^θ. This proves the uniform image envelope with constant A. Every restriction U^r:S→positive odd units is injective, since S is periodic with distinct points, or is a forward sequence without repeats. Therefore |S∩[1,X]|≤D_r(X), giving the uniform count. Finally use 1/x=∫_x^∞ t^−2 dt, interchange nonnegative sum and integral, then use the uniform count. No exchange of fixed-depth limits is needed.

## Consequence: exact cycle valuation clock restriction
For a primitive cycle with q equal-clock blocks of h odd steps and total block valuation K, multiplication of literal successive ratios gives
    (2^K/3^h)^q = Π_(x∈S)(1+1/(3x)).
So for its minimum M≥128,
    0<K−h log₂3 ≤ A M^−η/(3q η log 2).
For q=3 the numerical coefficient is <2.003, uniformly in h. In particular if M≥2^30 then 0<K−h log₂3<1, so K can only be ceil(h log₂3). This last numerical inequality follows, for instance, from 0.03453<η<0.03455 and A<0.432. It is a conditional-on-minimum restriction, not an assumption that such a cycle exists. Without any minimum bound the product gives the immediate linear K≤2h (strict unless the orbit is the fixed point 1), which is already stronger than the quadratic idle-carry cutoff. The new uniform reciprocal estimate is stronger in that the additive clock overhead is **bounded independently of h**, with an explicit decaying minimum-height factor.

An injective infinite orbit similarly has convergent total log correction Σ log(1+1/(3x)); thus after discarding any initial nonunit, U^r(x)/(x·3^r/2^K_r) tends to a finite positive limit. This exact multiplicative comparison does not control the valuation clock along that individual orbit, which remains the main open obstruction. Nothing here proves global Collatz convergence.

## Why this is a real uniform transfer
A density bound at fixed r alone is not enough to derive any power saving. The explicit error 2·3^r+((3/2)^r−1)/3 is the missing growing-clock estimate. The exponent above is small but strictly positive. The same physical-image argument applies to every injective set for all forward iterates, not merely cycles with equal blocks.

## Comparison with archived thin-orbit work (scope correction)
The [composition of the thin-orbit count with reciprocal carry summability](https://github.com/eliottcassidy2000/math/commit/09b19c8122892b2cdb75af82da0f3029b69fb8f7) already gives summability using a **stronger asymptotic exponent** 0.9499555..., with logarithmic savings. The result here is not an improvement of that exponent or a claim of first discovery of summability. Its distinct contribution is the elementary growing-depth image error and fully explicit constants, giving the concrete equal-clock K ceiling at M≥2^30 without importing an unspecified thin-orbit constant. These two proofs control the same simple-orbit geometry from different representations.

The published [Bařina 2025 verification through 2^71](https://link.springer.com/article/10.1007/s11227-025-07337-0) supplies M≥2^71 for every nontrivial positive integer cycle (external computational theorem, not replayed here). Our explicit bound then gives total valuation excess <1.11, hence if the number of odd steps and total valuation are both multiples of any q≥2, the per-block excess is <0.555. In particular for the actual nontrivial equal-clock 012 target **K=ceil(h log₂3) is the only possible clock at every h**, not just in a bounded length range. This is a deduction from the cited verification and the explicit image envelope, not a proof of existence or nonexistence. For q=1 the total valuation can be only ceil(H log₂3) or one more.
