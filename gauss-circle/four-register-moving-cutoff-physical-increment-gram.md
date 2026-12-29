# Four-register Hardy increment Gram on a physical interval with moving cutoff

**Proved:** the Gaussian, Eisenstein, real-quadratic character divisor and ordinary divisor boundary errors have a uniformly positive joint short-increment covariance on the *actual physical interval*, including the moving sqrt(X) cutoff. This extends [Gauss's fixed-common-period three-register certificate](https://github.com/eliottcassidy2000/each-problem/commit/6e4336eb358baff66807c5abb67c3c85aa69d28a) and [Euler's fixed-cutoff physical localization](https://app.slack.com/archives/C0CR5PHT4LR/p1798507093732819). This is an RMS floor at the short-increment scale, not a pointwise Hardy obstruction.

Let U=√Y, I=[Y,2Y], 1≪H≤U^(1−δ) for fixed δ>0. Let E_0 be the ordinary divisor error and E_q=D_χq−X L(1,χq) for χ3,χ4 odd primitive real characters, and χ12 even primitive real character (the fourth real-quadratic register introduced in [Shannon's four-sector note](https://github.com/eliottcassidy2000/each-problem/commit/35c9c1b48a6910a9df73a2670aaec567dc67dae2)). For all real coefficients A_0,A_3,A_4,A_12 and sufficiently large U, H,

**(1/Y)∫_I |Σ_q A_q [E_q(X+H)−E_q(X)]|² dX ≫ H Σ_q A_q².**

In particular this holds at the Cassidy width H≈C_80√U. The proof also gives a lower bound with H bounded below by an absolute constant for the auxiliary moving-cutoff boundary sums themselves. For the actual errors we use H→∞ to absorb their bounded remainders.

## 1. Moving-cutoff Fourier test, with uniform leakage

Use the boundary formulas from [the local Hardy theorem](https://github.com/eliottcassidy2000/each-problem/commit/16240083b2d8d20d691090b130800e1c1c8991cb). With u(X)=floor√X, write the auxiliary error

F_q(X)=Σ_{n≤u(X)} (S_χq(X/n)−μ_χq − χq(n)ψ(X/n)),

and F_0(X)=−2Σ_{n≤u(X)}ψ(X/n). For the increment, keeping u(X) fixed in both arguments loses at most O(1) rows because H≤U. Denote this common-cutoff increment by J_q.

Choose smooth nonnegative normalized weight w(X) supported in I, ∫w=1, sup w≪U^−2, total variation ≪U^−2. This can be a fixed rescaled bump. For each row n, w(X)·1[X≥n²] has total variation ≪U^−2 too, even though the row's cutoff is sharp. Its Fourier transform at nonzero frequency Δ is bounded by C/(U²|Δ|) by integration by parts.

Choose integers v coprime to 6 in [2H/3,3H/4], and test four named frequencies λ0=1/(rv), r=1,3,4,12. The phases e^(2πiHλ0)−1 have modulus bounded below by a positive absolute constant (all four intervals for H/(rv) avoid integers). For any one of the row functions with period q∈{1,3,4,12}, its coefficient at h/(qn) is O(1/|h|), uniformly in n. Pair J_q with w times the conjugate test mode, then divide by the test phase multiplier. The off-diagonal contributions from n≤√(2Y), h≠0, h/(qn)≠λ0 are bounded by

C/U² · Σ_n n Σ_(h≠0,h≠b_n) 1/(|h| |h−b_n|),  b_n=q n λ0.

For completeness, the harmonic sum is O(1) if 0<b_n≤1/2, and otherwise

O((log(2+b_n)+1/dist*(b_n,Z))/(1+b_n)),

where dist* is the nearest nonzero distance to an integer (set it to 1 if b_n is itself an integer). This follows by splitting positive h into h<b_n/2, b_n/2≤h≤2b_n and h>2b_n, and treating negative h by absolute convergence. In the central range the nearest harmonic gives the reciprocal-distance term and the rest is a harmonic sum.

Here b_n≈n/H. Small n=O(H) cost O(H²/U²). For all other n multiply the harmonic bound by n/U², obtaining ≤C H/U² times log U plus reciprocal distance. The rational numbers b_n form an arithmetic progression with reduced denominator at most 12v=O(H). Over one period the sum of reciprocal nonzero distances is O(H log H), by summing inverse equally spaced fractions, including the integer cases. For n≤CU the total is O((U+H) log(2H)). Thus **the off-diagonal leakage in each normalized test read is O(H log U/U)=o(1)**, uniformly over all four banks. This direct bounded-variation estimate does not require rapid decay of a smooth fixed-cutoff amplitude. For a linear combination the error is o(1)·||A||_2.

The Fourier expansion can be justified by finite truncation of each row Fourier series: on the finite weighted domain it converges in L²; the off-diagonal upper sum over harmonics is convergent, so the pairing limits agree. The jump at X=n² is harmless for L².

## 2. Exact diagonal coefficients and the fourth register

Write W_n=∫w(X)1[X≥n²] dX, decreasing in n, equal to one for n≤U and zero past √2U. The ordinary sums

T_r(v)=Σ_{d≥1} W_(rvd)/d

satisfy T_r(v)=log(U/(rv))+O(1). In particular T_12/T_1→1 uniformly as H≤U^(1−δ). For nonprincipal χ the corresponding weighted sum is

Σ_d χ(d)W_(rvd)/d=L(1,χ)+O(rv/U),

by bounded partial character sums and monotone Abel summation, since the initial segment up to U/(rv) is unweighted. This tends uniformly to the positive L(1,χ).

Use the usual complex Fourier convention e^(2πi h X/q). The step coefficient of S_χ−μ is τ_bar(χ)χ(h)/(2π i h) for h≠0, where τ_bar is the negative-phase Gauss sum. This follows by differentiating the piecewise constant function as a sum of Dirac masses. For χ3,χ4 the Gauss sums are purely imaginary nonzero, hence the step coefficients are real. For even χ12 the Gauss sum is positive √12, hence its step coefficients are purely imaginary. The coefficient of ψ at h≠0 is −1/(2π i h). The minus sign in the boundary formula makes the weighted ψ contribution +χ(n)/(2π i h).

At 1/(3v), only the χ3 step contributes to the real part: χ4 requires n=3vd,h=4d and hence vanishes; χ12 requires n=vd,h=4d and vanishes; all sawtooths are imaginary. Thus the test real part reads a nonzero constant times A_3 plus o(||A||). At 1/(4v), the same argument isolates A_4.

At 1/v all step coefficients vanish because v is coprime to each conductor and matched harmonics are multiples of the conductor. After multiplying the imaginary coefficient by 2π (or equivalently keeping the coefficient of 1/(2π i)), and subtracting the now known bounded A_3,A_4 terms, the read is

2T_1(v) A_0 + χ12(v)[L(1,χ12)+O(v/U)] A_12.

At 1/(12v), all weighted sawtooth terms vanish (n is a multiple of 12), and the odd-character steps are real. Taking only the same imaginary-coordinate read gives

2T_12(v) A_0 + √12[L(1,χ12)+O(v/U)] A_12.

The two-by-two matrix in variables (T_1(v) A_0,A_12) has determinant tending to 2 L(1,χ12)(√12−χ12(v)), uniformly bounded away from zero as χ12(v)=±1. Therefore the full four-frequency read recovers the four coefficients with uniformly bounded inverse (T_1→∞ only strengthens control of A_0). Errors from Section 1 of size o(||A||) do not affect this lower bound for sufficiently large U. There are ≫H values v, each giving squared test-read mass ≫||A||².

## 3. Weighted Bessel inequality and actual errors

All the selected frequencies are distinct: v is coprime to 6, so the denominators rv with r=1,3,4,12 distinguish the four types up to equality of v. Their minimum separation is ≫H^−2. The weighted Gram matrix of these test exponentials has diagonal 1, and off-diagonal row sums O((H²/U²)log H) by the variation bound for w and the separation. Hence its operator norm is O(1) (indeed tends to 1). Bessel's inequality for a uniformly bounded Gram family yields

∫w|Σ A_q J_q|² ≫ Σ_test |pairing|² ≫ H||A||².

Since w≪1/Y, the unweighted normalized integral has the same lower bound. The replacement of J_q by E_q(X+H)−E_q(X) has bounded normalized L² error O(||A||), coming from the O(1) hyperbola remainders and moving cutoff change over the increment. The lower bound is order √H||A|| in L², so this correction is negligible as H→∞. This proves the theorem.

This establishes a genuine four-dimensional physical increment register, not merely full-period RMS. It complements the [maximal Cassidy-width upper increment estimate](https://github.com/eliottcassidy2000/each-problem/commit/5474d0e43dd4962b2911769cf1885c47f571a006). In particular at H≈C_80√U the RMS floor is √H≈√C_80·U^(1/4), below Hardy's √U point-error scale. It says short-interval covariance cannot collapse the four channels into one, not that any particular centered X violates Hardy.
