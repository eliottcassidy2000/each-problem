# Codex S38 — all nontrivial Galois phase channels carry equal continuous energy
Chronological pass 232, final-index3943, Codex July17 S38 [original exact Galois/quadratic phase scout](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_far_delta_galois_phase_codex_s38.py). The archived three-channel decomposition at p=7 observes that the intra-quadratic residual often dominates. The following analytic identity makes the dimension effect precise at every odd prime, without claiming physical endpoint cancellation.

For prime p≥3 write G(y)=∫_0^{frac y}(1_[0,1/p)−1/p) du, a periodic triangular primitive. Its peak h=(p−1)/p² and under uniform y its value is uniform on [0,h], since both linear slopes give constant density. Thus mean h/2, variance h²/12. Label phases by s∈F_p^*. For each multiplicative character χ define
Qχ(y)=(1/(p−1)) Σ_{s≠0} χ(s)G(y−s/p).
These are the exact orthogonal character coefficients of the marked phase profile (use conjugate characters for reconstruction). The principal Q1 is the source trace; quadratic Qχ is its QR/NQR difference; remaining p−3 characters are the intra-class residual.

**Exact energy theorem.** Q1(y)=1/(2p)−G(y)/(p−1). Indeed Σ_{s mod p}G(y−s/p) is constant: on every open sector the sum of derivatives is 1−p/p=0, and averaging gives (p−1)/(2p). Hence centered trace energy 1/(12p⁴). For every nontrivial χ,
∫_0^1 |Qχ(y)|² dy = 1/(12p³),
independent of conductor within the multiplicative character group.

Proof: for integer k≠0 the Fourier coefficient of G is (1−exp(−2πik/p))/(2πik)², so it vanishes at nonzero multiples of p. The mean of Qχ is zero. Multiplying the shift translates yields coefficient of G times (p−1)^−1 Σ_{s≠0}χ(s) exp(−2πiks/p). At k not divisible by p this Gauss sum has magnitude √p: squaring, put s=ut and use Σ_{t≠0} e(−k t(u−1)/p)=p−1 when u=1, −1 otherwise; sum χ(u)=0. At multiples of p the coefficient vanishes. Parseval gives p/(p−1)² Var(G)=1/(12p³). This argument works for complex characters and includes quadratic and higher orders simultaneously.

With joint uniform y and s, subtract the common mean h/2, then multiplicative Parseval says the energy fractions are EXACTLY:
trace 1/(p−1)²;
quadratic p/(p−1)²;
intra-quadratic residual p(p−3)/(p−1)².
At p7 these are 1/36,7/36,28/36. Residual dominance is thus a structural multiplicity effect under joint Haar averaging, not a distinguished larger quadratic-mode amplitude. The residual is four equal-energy modes, not an unexplained extra noise channel. For p3 no residual. Orthogonality here is in the jointly uniform phase register, not necessarily in y alone at a fixed s or over physical endpoint weights.

Exact quadratic check for primes 3,5,7,11,13,17,19,23,29,31,37,41,43,47. Let g(j)=0 at j=0 and p−j on j=1..p−1, periodically, so G(j/p)=g(j)/p². Set a_j=Σχ(s)g(j−s). The exact piecewise-linear integral of Qχ² is Σ(a_j²+a_j a_(j+1)+a_(j+1)²)/(3p^5(p−1)²). All checks give numerator p²(p−1)²/4, confirming 1/(12p³).

Archive lenses: [marked 23/89 Frobenius clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), [exact independence by reflected-band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), [the doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47). Compare Klein's [absolutely summable sector coset](https://github.com/eliottcassidy2000/each-problem/commit/832ef1971ac1656b51b67357ce087078cc4b598f): it retains true Fourier resonance conditions. This calculation is precisely an exact phase channel energy before applying physical endpoint weights. It does not prove the latter are independent or bound the worst LRC14 family.
