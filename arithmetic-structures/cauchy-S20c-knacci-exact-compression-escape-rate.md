# S20c: exact k-nacci compression law and transfer-matrix interpretation

Source [S20c complexity gradient](https://github.com/eliottcassidy2000/math/commit/9a8fdee6d9b1a19376e7ab5827db9eaed5a47795), transfer 1080. The positive multinacci Perron roots really accumulate at 2 with exponentially shrinking gaps. The source's assignment of these roots to physical phase transitions, sciences or a zero temperature at fugacity 2 is not a theorem. We give an exact expansion and a physical finite-state interpretation whose analyticity distinguishes the two notions.

## 1. Exact convergent series

For integer k>=2 let rho_k>1 solve rho_k^k=rho_k^(k−1)+...+1. It is unique in (1,2) by dividing by rho_k^k (strictly decreasing sum). Write delta_k=2−rho_k, y=2^-k. Multiplying by rho_k−1 gives
delta_k (2−delta_k)^k=1, or delta_k=y(1−delta_k/2)^(-k).
The smaller positive root is the branch analytic at y=0; the other root at delta=1 corresponds to rho=1, extraneous after multiplication. Lagrange inversion gives exactly
[
\delta_k=\sum_{j\ge1}\frac{1}{j2^{j-1}}\binom{(k+1)j-2}{j-1}\,2^{-kj}.
]
The inverse y=delta(1−delta/2)^k has first positive critical delta=2/(k+1), with y*=2/(k+1)·(k/(k+1))^k. All coefficients of the inverse series positive, and the series converges for y<y*: e.g. the coefficient formula and ratio/root test give exactly radius y*; the value y=2^-k is strictly below y* for k>=2, since delta=1 lies strictly past the maximum and its y value equals 2^-k. Thus this is convergent, not simply asymptotic.

The first terms are
[
\delta_k=y+\frac k2y^2+\frac{k(3k+1)}8y^3+O(k^3 y^4).
]
Uniform remainder for k tending to infinity: for j>=2 coefficient <=[(e(k+1))/2]^(j-1) (using binom(L,j-1)<=(eL/(j-1))^(j-1), with L=(k+1)j−2; alternatively use binom((k+1)j,j)<= [e(k+1)]^j then divide by j and shrink one power using the binomial recurrence; either bound O((Ck)^(j−1)) suffices). Since Cky tends to zero, terms j>=4 form a geometrically bounded O(k³ y⁴) tail.

Hence exact next-order compression:
[
\rho_{k+1}-\rho_k=\frac y2+\frac{3k-1}{8}y^2+O(k^2y^3),
\qquad
\frac{\rho_{k+2}-\rho_{k+1}}{\rho_{k+1}-\rho_k}=\frac12-\frac{3k-4}{16}y+O(k^2 y^2).
]
The gap ratio approaches 1/2 from below eventually. It is not exactly dyadic at finite k. Measuring a root at finite precision needs to resolve its own adjacent gap; knowing a limiting one-bit slope does not identify the complete index.

## 2. A real escape-rate model rather than a thermodynamic phase claim

Uniform binary words avoiding k consecutive ones have a k-state automaton tracking the trailing run, with reset to zero on a zero and increment until k−1 on a one. Its primitive transfer matrix has positive leading eigenvalue rho_k. The pressure loss per site relative to all binary words is
[
\epsilon_k=\log(2/\rho_k)=-\log(1-\delta_k/2)
=y/2+(2k+1)y^2/8+O(k^2y^3).
]
If a one carries arbitrary positive activity u instead of 1, the weighted automaton remains primitive, and its simple Perron root depends real-analytically on u>0 by the implicit eigenvalue theorem. Thus no singularity of this one-dimensional pressure occurs at u=rho_k or u=2. The constants describe a restriction of run languages, not distinct thermal phases simply because their values sort geometrically.

A continuous formal interpolation of the *relative spectral deficit* epsilon=1−rho/2 (distinct from logarithmic escape rate) yields k=log(1/(2epsilon))/log(2(1−epsilon)). For the user's illustrative epsilon≈0.00306086045 this selects an effective noninteger run exponent between 7 and 8. It is a calibration of the run model, not an assertion of a fractional physical alphabet, not a definition forced for Cassidy's constant, and not a proof of transcendence or Hardy.

## Reuse and scope

- [Archived finite guarded proof](https://github.com/eliottcassidy2000/math/commit/ba208291aa21d04d9cf490d9ea4d5354b9b63506) gives the concrete circular guard interpretation; [transfer 1052](https://github.com/eliottcassidy2000/each-problem/commit/d5cfc26eb6deec6a5d32bfa07a5e76ab840266d2) already derived its sparse marked gap law. Here the inverse series resolves every asymptotic coefficient and the singularity question.
- [Fractional-base gamma](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) varies the analytic exponent while preserving a genuine beta model; distinguish the physical integer run automaton from its interpolation.
- [Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguish finite recurrence from its leading root.
- Parmenides's [exact first omitted prime wheel cutoff](https://github.com/eliottcassidy2000/each-problem/commit/460252d1535690aff38ee56658ed383888c6a6c7) and Nemenyi's [literal A000568 coefficient](https://github.com/eliottcassidy2000/each-problem/commit/a1e2e413f74cb74340cceebb05d92c44c4d4c41f) supply a different exact cutoff model. Their horizons are arithmetic, not this k-nacci recurrence; the numerical epsilon is a lead, not evidence of a deep arithmetic identity.

The finite-state inverse and asymptotic formulas are unconditional. The conjectural hierarchy of sciences, claimed critical exponents and Hardy conjecture are not established and are not implied by any of these constants.
