# One clock's arrival profile stably recovers the terminal mark distribution

24 Dec 2026. [Pinned arrival_profiles.tex L1–1054](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex) read through EOF, including source derivative, singular/null-support proof, and variation formula. We use the derivative identity exactly as proved there (credited by source to Leen), and give a quantitative inverse from arrival-date statistics to the actual phase law and, when the clock's period exceeds its support width, to the full terminal mark law. Also a rigorous profile-amplitude bound using the source-linked reciprocal theorem. This is an inverse of the visitor distribution, not proof of full basin membership.

For a fixed positive unit target y, μ_y is the finite atomless mark measure of mass d(y)>0, supported in [D_*,1]. Write H=-log_2 U for the log mark under normalized μ_y; H∈[0,L] with L=−log_2 D_* (or any verified sharper bound). For clock costs (a,b) coprime nonnegative, P=b+a(θ−1), Q=2^P, ν_P=law(H mod P). The source defines Ω_P=f_P*ν_P with f_P(z)=C_P 2^([z]_P), C_P=P ln2/(Q−1), and proves
```
dΩ_P = ln2 Ω_P dz − P ln2 dν_P
```
on the circle. Its mean over a period is 1.

## 1. Sharp forward and explicit inverse in the circle arc norm

For two atomless phase probabilities ν,ν' on the same period P, let Δ_arc=sup_I |ν(I)−ν'(I)| over circular arcs, and e=||Ω−Ω'||_∞. Then
```
e <= P ln2 · Δ_arc,
Δ_arc <= (1+2/(P ln2)) e.
```
Thus the forward profile map and its inverse are bi-Lipschitz between this arc discrepancy and the uniform profile norm, independently of whether the phases have densities or are singular continuous.

Proof. Put σ=ν−ν'. For each z choose the cut of the circle at z. On the open interval of phases (z,z+P), h↦f_P(z−h) is smooth monotonically decreasing, with total variation C_P(Q−1)=P ln2. Its jump at the cut gives no contribution because both measures are atomless and σ has total mass zero. The cumulative S(h)=σ((z,h]) satisfies |S(h)|<=Δ_arc and vanishes at both cut endpoints. Integration by parts gives |∫ f_P(z−h)dσ|<=P ln2 Δ_arc. This forward constant is sharp in the class of atomless laws: put unit uniform masses on two disjoint intervals shrinking to opposite sides of the cut. Arc discrepancy is 1, and the profile difference at the cut approaches the jump height P ln2. (This does not assert real Collatz phase laws saturate it.)

Conversely integrate the source derivative difference on any unwrapped arc (a,b]:
```
σ((a,b]) = (1/P)∫_a^b(Ω−Ω')dz
         − [(Ω−Ω')(b)−(Ω−Ω')(a)]/(P ln2).
```
Its absolute value is at most ((b−a)/P+2/(P ln2))e. Arcs crossing the original seam are treated by periodic continuation. Atomlessness handles endpoints. This proves the inverse. Fourier coefficients in normalized Fourier convention obey
```
hat Ω(k) = [ln2/(ln2−2π i k/P)] hat ν(k).
```
The factor never vanishes; this is an alternative exact recovery route. The arc-norm inverse is stronger than estimating each Fourier coefficient separately when using an empirical profile with unknown singularities.

## 2. Recovering the full terminal distribution from one clock

If P>L then H is supported in an interval shorter than the period, and folding is injective on [0,L]. Recovery of ν_P via the derivative yields H by its unique representative there; U=2^(−H) then recovers the normalized mark distribution. Its mass d(y) is already the visitor density. More generally, if the profile for P>L is recovered to uniform error e, the recovered full mark law differs in interval norm by at most (1+2/(P ln2))e (no extra factor, since the log transform is monotone and there is no wrap). For another period P', folding [0,L] requires at most ceil(L/P')+1 lifts for each circle arc. The above forward bound thus gives cross-clock stability constant
```
||Ω_(P')−Ω'_(P')||∞ <= P' ln2 [ceil(L/P')+1] [1+2/(P ln2)] e.
```
In the no-wrap regime P'>L an interval on the circle can meet the image of [0,L] in at most two disjoint intervals, hence factor 2 suffices. This is a precise transfer between clocks, not an assumption of a uniform phase.

The source's profile theorem provides a conceptual observation mechanism from integer-date counts: for fixed y and clock, in central windows of dates |N−Av|≤M B_v the count probabilities divided by d(y)g_v(N) approximate the phase profile uniformly, because the main Gaussian is bounded below by a constant times 1/√v there. Use the empirical visitor proportion d_X→d(y) if d(y) itself is unknown. A central window contains a consecutive block of lengths tending to infinity; irrationality of ω/P gives phase grids whose covering radius tends to zero uniformly in starting phase. (For each precision choose one finite dense initial collection of rotation multiples; its translates have the same covering radius.) The continuous Ω_P is therefore uniformly reconstructible from normalized central-date probabilities by nearest-sample or continuous interpolation, with error at most the sample error plus its modulus of continuity at the grid radius. Using the above arc inverse then recovers ν_P, and if P>L, the full actual terminal mark law. This is asymptotic identification, not a computable convergence rate absent quantitative source error; it requires only one clock with long enough period, which can always be chosen by large coprime costs.

## 3. An explicit no-wrap/amplitude consequence of the external residue bound

The [Nikzad–Frinkle–Bagherzadeh draft, finite-path residue theorem 2.22 and 2.23](https://hexagonmath.org/pdf/2611.00033#page=36) states ρ_F<4/3 for any nonrepeating shortcut path with inputs >1. It relies on its stated finite record inputs; we use this theorem as a premise, not an independent verification. A first-visit path to any positive y has distinct departure states; if none is 1 its mark is D=ρ_F^(-1)>3/4. A path visiting input 1 can only subsequently first reach 2, and only occurs from start 1 (any other arrival at 1 must have passed 2 already); its D=3/4. Thus all first-visit terminal marks satisfy D>=3/4, assuming those source results. Their support has L<=log_2(4/3)≈.4150.

The smallest positive allowed clock period is θ−1=log_2(3/2)≈.5850 (even count). Hence **under that external theorem, every clock profile individually identifies the full unwrapped mark law**. No combining two clocks or guessing an integer branch is needed. The unconditional statement remains one clock with P>−log_2 D_* using Plasma's own reciprocal bound.

On any support interval [0,L] with L<P, the unique open gap (L,P) has no folded mass; source derivative then gives exponential increase. More explicitly,
```
Ω(0)=Q C_P E U,
Ω(L)=2^L C_P E U,
max Ω/min Ω >= Q·2^(−L).
```
The identity at 0 uses that the atomless law has no mass at H=0; at L both endpoint ties are null. Therefore the source mark first moment c_y^flat/(κ y d(y)) is recovered directly by Ω(0) through E U=(Q−1)Ω(0)/(Q P ln2). The amplitude ratio lower is (3/4)Q under the draft premise: at least 9/8 for even-only, 3/2 for odd-only, 9/4 shortcut, 9/2 ordinary clocks. This is a uniform, explicit nonconstancy witness, independent of a finite sample. When L<P/2, the first phase Fourier coefficient obeys |hatν(1)|>=cos(π L/P) by rotating the supporting arc to be centered. Thus |hatΩ(1)|>=ln2·cos(πL/P)/sqrt((ln2)^2+(2π/P)^2), strictly positive. The no-wrap bound gives this for Q>=2, but not necessarily for Q=3/2. These are lower bounds on the source's periodic profile variation in amplitude; its already-proved total variation 2P ln2 is a different quantity.

## Comparisons

- [S20be minimal named coordinate cycles](https://github.com/eliottcassidy2000/each-problem/commit/dc9ad0ce699485e3bc2a4ddbcdbfcb76d92a7a8b) keeps the true map back from a score observer; here the sawtooth convolution is an exact invertible observer with arc stability.
- [S20bd floor-density Stieltjes transform](https://github.com/eliottcassidy2000/each-problem/commit/4c3e0f858f89f4b5abea681e2d8ae0cd226a32af) separates a recovered moment measure from a scalar constant. Here the Fourier multiplier is everywhere nonzero, recovering the entire law rather than just its first moment.
- [Improved terminal Hölder bound](https://github.com/eliottcassidy2000/each-problem/commit/f9b8483b580464472f9611177372c48c9a158981) helps interpolate actual profile samples, and [three-height reciprocal correction](https://github.com/eliottcassidy2000/each-problem/commit/a9d83ce01433047ea1e55e9fee83b50c2fd1ae05) uses the same external high-range draft with finite record assumptions stated separately.
- Lagrange's [static three-/four-view recovery](https://github.com/eliottcassidy2000/math/commit/299318fb761734e9af6df63cf9dc7d366152eb23) exploits a hidden-rank read. Here an entire arrival profile is necessary (unless a finite parametric phase model is separately established), and irrational phase sampling supplies it. No descent conclusion follows from recoverability.
