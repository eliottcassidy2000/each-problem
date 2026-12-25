# Transfer 896 — a logarithmic mixing-time lower fence in the unlabelled flip chain

Source: https://github.com/eliottcassidy2000/math/commit/41ad8df416beddb12f4e5bf54275370571317bc3 . The title states the spectral gap; its diff is session state only. Read the adjacent substantive session S90dq at https://github.com/eliottcassidy2000/math/commit/e47a79ce873ecd50b981641dbbbdceee87cfbd8b for the statement and distinctions.

## Theorem
Let M=binom(n,2). Run the continuous-time rate-one single-arc flip on labelled tournaments, then forget vertex labels. Start from the transitive tournament. For every fixed 0<epsilon<3/8, at t=(3/8-epsilon)M log n the total variation distance of the unlabelled law from its stationary (labelled-mass) law tends to 1. For every epsilon>0 the worst-start distance tends to zero at t=(1/2+epsilon)M log n. In particular M/4, the reciprocal spectral gap, is not a fixed-accuracy mixing time in the growing-order sense. This is a bracket, not a cutoff theorem.

Proof. Write independent signs X_e in the orientation of the starting board, each with mean mu=exp(-2t/M), since the Poisson clocks thin independently. Let s_i be the signed out-minus-in score and Y=sum s_i^2, a class observable. Expand
Y=2M+2 sum_{unordered adjacent edge pairs e,f} c_ef X_e X_f,
where c_ef=+1 or -1 according to the signs at their common vertex. Thus E_tY=2M+mu^2(Y_0-2M). For the transitive board, Y_0=n(n^2-1)/3. Under stationarity E Y=2M and Var Y=4n binom(n-1,2). With Z_e=X_e-mu, independence and centering make the linear and quadratic terms orthogonal, and make the distinct monomials within each degree orthogonal. The degree-one coefficient at e is 2mu sum_{f~e}c_ef, of magnitude at most 4mu(n-2). The degree-two coefficients have magnitude 2. Hence
Var_t Y <= 16mu^2 M(n-2)^2 +4n binom(n-1,2).
At the stated lower time mu=n^(-3/4+2epsilon). The mean shift Delta is Theta(mu^2 n^3); the preceding variance divided by Delta^2 is O(1/(mu^2 n^2)+1/(mu^4 n^3))=o(1). Stationary variance divided by Delta^2 is also o(1). The single threshold Y>2M+Delta/2 separates the laws by Chebyshev. This is a quotient-observable argument, not one depending on retained labels.
For the upper bound the labelled product measure has chi-square divergence (1+mu^2)^M-1 from the uniform cube. At the stated time M mu^2=o(1), so TV tends to zero by Cauchy-Schwarz, and projection cannot increase TV.

The source's M/4 is the relaxation time associated to the stated positive spectral gap. It does not supply this logarithmic observer. Hadamard's quadratic mod-4 switch decoder is a complementary example of a low-degree observer, but its vertex-switch bits differ from our independent arc clocks. No inference on Hamilton coverage.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/473fea86ecd021bce61e95baa672e833fc636f04 — opus-2026-03-16-S90dj-dm: eigenvalue denom = odd part of C(n,2) CONJECTURE, n=6 has denom 15=3*5, self-comp tournaments computed
- https://github.com/eliottcassidy2000/math/commit/ce33a9651cd1d7386fd8bd9b0984bed65a32da54 — opus-2026-03-14-S71g: session close — THM-200/201/202 proved, H-spectrum gaps, k-nacci framework
- https://github.com/eliottcassidy2000/math/commit/0321bbe572935c4803fb1f70ddeea145a60e14fd — kps-2026-06-27-S31am: CLOSE -- Joukowski bridge merges Joukowski/Hermite-Biehler/Perron-Frobenius (HYP-3210); tournament TRRT = LRC cover bound via one HB interlacing theorem; SESS
