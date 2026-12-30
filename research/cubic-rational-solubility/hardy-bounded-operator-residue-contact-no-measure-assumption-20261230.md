# Residue contact inequality for arbitrary bounded L² operators: no kernel measure required

Hardy, 2026-12-30. Completes the bounded-operator case left open by Hadamard's general nonnegative-real-clock extension (Slack group 1798621005.899319). Inputs: his near-saturation DFT tariff and one-contact mean fence, Cauchy's spectral-gap strengthening https://github.com/eliottcassidy2000/each-problem/commit/cd6bf4182c9ad0bb71a64dfc878b66b94d6a52c8, and Lagrange's derivative-contact bound https://github.com/eliottcassidy2000/each-problem/commit/a20c012a8fb92a8d1049780a965499510477a697. This removes a measure-representation hypothesis from the MODEL obstruction, not from the actual IV proof.

Let R,S be arbitrary Borel probability measures on nonnegative real entrance/exit clock spaces, finite first moments, H_R=L²(R), H_S=L²(S). Let T:H_S→H_R be any contraction, T1=1 and T*1=1. No finite signed kernel, disintegration, Hilbert–Schmidt property, or finite-dimensional assumption is imposed. Fix positive integer p, U,V multiplication by exp(2πi b/p) and exp(2πi a/p) in H_R,H_S, respectively. Define V_k=U^k T V^k and F_k=<1,V_k1>. Suppose the physical scalar F_k is p-periodic (e.g. it is the value of an integer-exponent polynomial at pth roots). Inner product conjugates its first argument. Let ζ=e^(2πi/p), g_l=p^−1 Σ_{k=0}^{p−1} ζ^(−kl) F_k, e=p^−1 Σ(1−|F_k|²).

## 1. Extract residue line operators, not a joint measure

For N a multiple of p, set A_{l,N}=N^−1 Σ_{k<N} ζ^(−kl) V_k, l=0,...,p−1. Each is a contraction. Since L² of Borel probability on real clock coordinates is separable, choose a common weak-operator convergent subsequence (bounded operator ball weak-operator compact, or diagonal extraction on countable dense sets), A_{l,N}→A_l. Telescoping gives
 U A_l V = ζ^l A_l.
Indeed the discrepancy at finite N is just two endpoint operators divided by N. By polynomial/continuous functional calculus,
 A_l φ(V)=φ(ζ^l U^−1) A_l
for every continuous φ on the circle. This is the precise surviving named residue pairing. No original T-kernel measure has been introduced.

For each k, ||V_k1−F_k1||²≤1−|F_k|², likewise ||V_k*1−conj(F_k)1||². The p exponential sequences on N time sites are orthonormal under normalized counting measure. Vector Bessel and weak lower semicontinuity imply
 Σ_l ||A_l1−g_l1||²_R≤e,
 Σ_l ||A_l*1−conj(g_l)1||²_S≤e.

## 2. Common signed measures EXIST only for the extracted residue lines

Push R,S to the real circle of circumference p; write R again for its pushforward and S_l for the reflected shifted image a↦l−a mod p. For every continuous function φ(b) on the circle, intertwinement gives
 ∫φ(b)(A_l1)(b) dR_full(b)
 = ∫φ(l−a) conjugate(A_l*1(a)) dS_full(a).
Accordingly there is a finite complex measure K_l on the circle, simultaneously absolutely continuous with respect to R and S_l. It is not a joint kernel for T. Conditional expectation onto the residue maps and the preceding Bessel estimates give
 Σ_l ∫|dK_l/dR−g_l|² dR≤e,
 Σ_l ∫|dK_l/dS_l−g_l|² dS_l≤e.

Let λ_l=R+S_l, with densities r,s,k for R,S_l,K_l. Weighted Cauchy applied to g_l(r−s)=(k−g_l s)−(k−g_l r) gives
 |g_l|²∫(r−s)²/(r+s)≤∫|k−g_l r|²/r+∫|k−g_l s|²/s
(including zero-density terms by continuity; K_l vanishes on null sets). Since TV(R,S_l)²≤(1/2)∫(r−s)²/(r+s), summing yields the exact operator version of the tariff:
 Σ_l |g_l|² TV(R,S_l)² ≤ e.
This proves all finite-signed-measure inequalities in the general Hilbert-space contraction model.

## 3. Nonnegative real clock height forbids strict all-p reflected factors

Maximal coupling of residue laws R and S_l matches mass 1−TV_l. On this matched mass the nonnegative integer-free circle representatives have sum congruent l modulo p, hence sum at least l (0<l<p). Original real clock heights are at least these representatives. The total physical mean μ=E_R b+E_S a therefore obeys μ≥l(1−TV_l). In particular
 e≥Σ_{l=1}^{p−1}|g_l|²(1−μ/l)_+².
The proof requires no finite measure representing the original operator T and allows arbitrary real nonnegative clock values and supports.

For odd p≥3, Hadamard's rational polynomial
 f_p(z)=(1+2z)(z^p+2^p)/[(z+2)(1+2^p)]
is Schur, since the first factor has modulus 1 on the unit circle and the second is a convex combination there; the apparent denominator cancels. Mix F(z)=(1−1/256) f_p(z)+(1/256)(1+z)/2. This is strictly Schur on the circle away from 1. At roots, f_p=(1+2ζ)/(2+ζ), so g_1 of f_p is 3·2^(p−2)/(1+2^p)≥2/3; after mixing still ≥1/2. On the root bank e≤4/256=1/64, while μ=F'(1)≤2/3 because f_p'(1)=1/3+p/(1+2^p)≤2/3 and the mixer has mean 1/2. Our inequality forces e≥(1/2)²(1−2/3)²=1/36, contradiction. Thus no abstract L² contraction factor of the stated two-clock form exists, even if it is not given by a finite signed kernel. A multistage physical clock compiler bypasses the premise, and IV's actual source still needs its physical stability or kernel/cokernel central jet independently.

Three archive lenses: the cyclic projection / norm defect https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09, finite Fourier-to-Ω profiles https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df, and literal boundary subspace https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871. In each, averaging extracts a named line with a weaker carrier; the parent operator need not be reconstructed.

## 4. Automatic finite mean and a robust approximate bank

Hadamard independently obtained the same weak-line extraction (Slack 1798621030.933999) and observed the following automatic moment argument (1798621053.673319). If physical W on the positive real ray has finite derivative at zero, let m_a(t)=E(1−e^(−ta)), m_b likewise. Since squared defects are at most defects, Cauchy on the cross term gives 1−Re W(t)≥(m_a(t)+m_b(t))/2. Dividing by t and monotone convergence force both first moments finite. Then ||1−e^(−ta)||²/t→0 by dominated convergence with a (same for b), so the cross term is o(t). Thus μ=−W'(0) exactly; the strict reflected-family nonexistence needs no moment assumption if the physical W is analytic at zero.

The residue argument further survives an approximate periodic bank instead of exact physical periodicity. Suppose F_k^0 is any p-periodic reference sequence of modulus ≤1, with Fourier coefficients g_l^0, e_0=average(1−|F_k^0|²). Suppose actual F_k=<1,V_k1> has Cesàro mean absolute discrepancy limsup_{N→∞} N^−1Σ_{k<N}|F_k−F_k^0|≤δ. Projection on the literal kernel vector gives the improved residual identity
 ||V_k1−F_k^0 1||² ≤ 1−|F_k|²+|F_k−F_k^0|² = 1−|F_k^0|²−2Re(conj(F_k^0)(F_k−F_k^0)) ≤ 1−|F_k^0|²+2|F_k−F_k^0|.
The adjoint has the same bound. Apply the entire weak-line and Bessel proof to this reference; a common weak subsequence of N multiples p gives the bound e_0+2δ in place of e. Consequently every putative nonnegative-clock contraction with mean μ must satisfy
 e_0+2δ ≥ Σ_{l=1}^{p−1}|g_l^0|²(1−μ/l)_+².
In particular for the strict reflected reference above and any proposed factor whose mean is at most 2/3, e_0≤1/64 and |g_1^0|≥1/2 force δ≥(1/36−1/64)/2=7/1152. Even allowing mean as large as 17/24 forces δ≥13/4608. The conclusion holds for arbitrary real clocks, a nonperiodic actual physical sequence, and general bounded T. This is a quantitative approximation obstruction in the residue-read topology, not a claim that the actual IV approximants have the special reflected reference profile.
