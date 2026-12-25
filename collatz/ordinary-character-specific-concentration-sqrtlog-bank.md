# Character-specific concentration: interval-residue bank up to exp(log(X)^(1/2-eps))

2026-12-25. Refines the [polylogarithmic Fourier escape theorem](https://github.com/eliottcassidy2000/each-problem/commit/0005e81b34bc49f8b3a2043e1d28e6322566c1c4) and [Euler's interval-grid quantifier split](https://app.slack.com/archives/C0CR5PHT4LR/p1798163961432489).

**Result.** Fix 3<C<9, a finite height/phase/local-word bin bank B, and E the confined population exponent. For a fixed nontrivial character of any modulus m coprime to 6 and any bin b, the number of confined physical L-step windows, L=floor(log_2 X), whose empirical marked character exceeds a fixed epsilon in magnitude is
    O_(C,B)(L m) 2^(E L+O_C,B(R_beta(L))) exp(-c_(C,B,epsilon) L/log(2m)).
The mixing cost in the exponent is now log m, not log^2 m. This is for character-specific concentration, NOT total variation mixing of the residue law.

For simultaneous uniformity over all normalized residue intervals and every m<=M, the necessary-law condition on a nonrepeating segment of duration H is consequently
    (D_X + R_beta(L) + log M + log L) log(2M) = o(L),
where D_X=max(0,E L-log_2 H). Under polylogarithmic entropy deficit and rotation-block discrepancy, M=exp(L^(1/2-eps)) is allowed for every fixed eps>0. This constrains actual near-maximal paths and does not prove one exists.

## 1. The escape theorem already controls a single mode after O(log m) blocks

The preceding proof gave, for any nonzero character index xi mod m and any initial residue, the estimate
    |E chi_xi(r_s)| <= A_C exp(-c_C s/log(2m))
after s complete independent flexible-run blocks. The constants are uniform in the starting phase, all m coprime to 6 and all nonzero xi. This uses actual consecutive swap frequencies 3^k w'=2^d w: a stretch of small centered representatives lifts to integer equalities and cannot persist beyond O(log m).

The previous macroblock length log^2 m was needed only when summing this estimate over all m-1 nontrivial modes to get small TOTAL VARIATION for the residue itself. The marked test in this note is
    f(b_j,r_j)=1[b_j=b] chi_xi(r_j),
or its real or imaginary part. We need not sum over the modes. Conditional on any finite local word history around a future marked time, the affine slope of that fixed suffix is a unit modulo m. It sends xi to another nonzero character; a multiplicative unit cannot turn it into zero. The earlier estimate is already uniform over these transformed indices. Hence the expectation of the marked test from any specified incoming residue decays at the same exponential rate, after discarding at most a bounded number of blocks used by the local marker. The height/phase bins depend on the phase and local sheets, not on the initial residue.

## 2. Character martingale with logarithmic macroblocks

Group K=ceil(A_C log(2m)) consecutive flexible-run blocks into a macroblock. A macroblock has O_C(K) chronological steps. Its word choices are independent of those of other macroblocks. The character expectation at a later time, conditional on the incoming residue of a macroblock q macroblocks earlier, has magnitude O_C(exp(-c q)), uniformly in which residue that is. For a fixed bounded local word record, account for the finite boundary history as above.

For the sum of marked character rewards, expose the independent macroblock words one at a time. Changing one choice changes the directly affected block and bounded neighboring records by O_C,B(K); at all subsequent macroblocks its effect on the CONDITIONAL EXPECTATION is at most O_C,B(K exp(-c q)). This follows by comparing two different incoming residues and using the uniform single-mode bound from section 1 for each of them. Summing the geometric series shows the Doob increments are O(K), rather than O(log^2 m). There are O(L/K+1) increments, so their squared sum is O(L K) for K<=L. The centered bounded-increment exponential inequality therefore gives
    Pr(|sum-E sum|>epsilon L) <= 2 exp(-c_epsilon L/K).
Apply separately to real and imaginary parts for complex tests. The mean from an arbitrary specified starting residue is O(K), by the same single-mode decay and bounded reward per macroblock. Once L/K is sufficiently large depending on the fixed deviation, we obtain the claimed exp(-c L/log m) tail for the uncentered nonzero character sum.

Notice the distinction: this does not say that after one such macroblock the full residue distribution is close to uniform. It says the conditional expectations needed for this SPECIFIC reward have decayed. A TV mixing step would be strictly more expensive and unnecessary.

## 3. Physical counting is unchanged

The exact ideal word count remains 2^(E L+O_C(R_beta(L))) by the convergent block grid estimate. The enlarged physical width adds at most two flexible sites at the full dyadic horizon, by integer-power separation, so this bound accounts for actual affine error. The finite label B only adds O_B(L) phase-cell boundaries, and actual bin/wall mismatches are O_B(1) sites as proved in the previous modular note. There are m possible initial residues; each legal parity word supplies O_C(1) actual integer starts inside the corridor. Multiplying the uniform character tail by this count proves the theorem.

In particular the initializer cost log m remains: nothing here replaces the physical initial residue by an independent random one. Euler's grid observation likewise correctly retains that cost and the cost of a union over all moduli. The improvement is in the exponential concentration denominator, not in those combinatorial factors.

## 4. Finite Fourier bracketing avoids a total-variation bank for intervals

For a fixed desired normalized interval discrepancy epsilon, use Euler's grid of O(1/epsilon) endpoints in [0,1] to bracket any interval; discrete uniform residue mass between neighboring grid points differs by at most O(epsilon+1/m). For each grid interval, approximate its lower and upper continuous ramps on the circle by trigonometric polynomials with uniform error at most epsilon. For completeness, such approximation follows by convolution with the positive Fejer kernels: mass of the kernel outside any fixed neighborhood of zero tends to zero and the continuous ramp is uniformly continuous. Add/subtract epsilon to retain lower/upper bounds. There are finitely many ramps; their Fourier degree and coefficient sums are constants depending only on epsilon.

For m larger than that fixed Fourier degree, the discrete uniform expectation of every nonconstant mode in those polynomials is zero; for a fixed bin b the contribution of the constant mode is just its actual empirical bin mass. Hence sufficiently small empirical marked character deviations on this fixed finite bank imply interval uniformity on every bin at accuracy O(epsilon). The finitely many smaller moduli can be tested directly with their entire Fourier banks. This argument tests normalized interval discrepancy, not TV across all m discrete singleton bins.

Combining section 3 for the finitely many modes with the union over moduli m<=M yields a logarithmic overhead O(log M+log L), in addition to D_X and R_beta(L). The fraction of bad windows on a nonrepeating orbit tends to zero under
    (D_X+R_beta(L)+log M+log L) log(2M) = o(L).
As before, average overlapping window rewards on any fixed positive macroscopic subwindow and remove O(L) endpoint terms. Uniformity for arbitrary intervals then follows by the grid and Fourier bracketing. Let epsilon decrease through a sequence of fixed tolerances. In a polylog-deficit and discrepancy regime, log M=L^(1/2-eps) meets this criterion, which improves the previous exponent 1/3 for log M.

This retains actual integer initialization and simultaneously tests every modulus in the growing bank. It does not establish uniformity modulo the product of those moduli, and does not by itself impose any conflict with a physical Farey cell.

Three archive lenses:
- [Two-design pair read versus higher mark](https://github.com/eliottcassidy2000/math/commit/f6a17c8a84854159bb95d0abd6f0f9685cbcdc81) distinguishes exactly which family of tests needs uniformity; here a fixed Fourier bank need not demand the full residue distribution.
- [Spectral flag construction](https://github.com/eliottcassidy2000/math/commit/710c5322775b163a16f73cfde7efb3e7b863be97) is a parallel for controlling named eigenmodes rather than summing a norm over all modes; that distinction saves a logarithm here.
- [Binomial law and active orbit coordinates](https://github.com/eliottcassidy2000/math/commit/fdf806f3b0fb6faf10f035079b050493be3a5175) suggests isolating the actual active randomness before a concentration estimate. The contracting character is the active register, with uniform legal run choices providing its randomness.

The unrestricted Collatz problem remains open. A duration saving requires a dynamical contradiction with the canonical profile or gap constraints, rather than simply ever-larger banks of necessary occupancy tests.
