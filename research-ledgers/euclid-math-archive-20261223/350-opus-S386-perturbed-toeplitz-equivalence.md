# Rotation 350 — a finite positive-definite test repaired by rational clearance separation
Source: [Opus S386 THM-1185](https://github.com/eliottcassidy2000/math/commit/3107979a650b4f7e9d095d7a230a163db09b0b0f). Its symbol calculation and essential-infimum obstruction at exactly λ=1/14 are correct: density-based positivity misses measure-zero witnesses. The broad claim that the positive-definite route cannot prove LRC even in principle is too strong. A small *height-dependent* downward radius perturbation repairs the test exactly, using the sum-only critical point theorem of pass347. What remains is proving the resulting finite spectral bound uniformly, not a proof of LRC.

**Theorem.** Given a nonempty finite family of positive integral speeds V with k=|V|, H=max V, put
 λ'=1/14−1/(56H), M=56kH².
 Let f(t)=Σ_{v∈V} 1[||vt||<λ'], and let T_M(f) be the M×M Toeplitz matrix with entries ĥ(j−i) (Fourier coefficients of f; indices 0,...,M−1). Then
  g(V)=max_t min_v ||vt|| ≥1/14
  if and only if λ_min(T_M(f))<1.
 More strongly the two alternatives are λ_min≤1/2 and λ_min≥1 respectively. In particular all exact tight families pass at this nearby radius with an explicit finite spectral margin. No numerical eigenvalue computation or asymptotic Toeplitz-limit assertion is required.

Proof of denominator separation: a positive maximizer is either at 1/2 or at a meeting of opposite signed active slopes. In either case its time is p/q with q≤2H (some sum v_i+v_j incl. double gives its grid). Its gap has the form m/q. If it is below 1/14, then 1/14−m/q≥1/(14q)≥1/(28H). In that alternative g<λ' and f≥1 everywhere, so every unit vector Rayleigh quotient, written as ∫f|p(t)|², is ≥1.

For the other alternative choose a witness t0 at radius 1/14. Each circular distance wave is H-Lipschitz, so on the circular interval |t−t0|≤ρ=1/(56H²) every distance is ≥λ', hence f=0 there. Use the normalized Fejér kernel
 F_M(s)=M^{-1}|Σ_{j=0}^{M−1} e^{2πijs}|²
 as the squared trigonometric polynomial of a unit vector, centered at t0. For 0<|s|≤1/2 we have |sin πs|≥2|s|, hence F_M(s)≤1/(4M s²). Thus ∫_{|s|≥ρ}F_M≤1/(2Mρ). Since f≤k on the complement,
  λ_min≤∫f(t)F_M(t−t0) dt ≤ k/(2Mρ)=1/2.
 Done. For radius 1/K generally, separation ≥1/(2KH), and the same argument at λ'=1/K−1/(4KH) gives M=4KkH². The exact rational discretization turns positivity into a logically equivalent *finite* test with a fixed spectral gap; a direct at-radius Lebesgue test would still fail on tight families.

Two observations. (1) The witness t0 is used only in the implication of an existing witness to a small Rayleigh quotient, not asserted in every family; the spectral inequality for all V is still an open task. (2) The matrix dimension grows quadratically with H; this is not a finite uniform-sized observer and does not contradict denominator unboundedness. The Toeplitz eigenvalue is a genuine robust alternative (gap ≥1/2), not the old zero-measure blind symbol test at the original radius.

Three archive lenses: [uncapped Toeplitz hidden-hole mass](https://github.com/eliottcassidy2000/math/commit/dc6f1a865b13661f4d987c3f201c12dd7cc49a21), [Fejér boundary profile dimensions](https://github.com/eliottcassidy2000/math/commit/7e15704bfce541ff4e0e93b2400984423245a09d), [exact nodal inertia](https://github.com/eliottcassidy2000/math/commit/a007fdfde8a5782640535e3a6e17e0d140369c68). Klein's [contact proof with a positive clearance margin](https://github.com/eliottcassidy2000/each-problem/commit/08bbbc48418dd4930822931baf7c818e0541165c) is a related use of exact height separation. Next: exploit the Toeplitz arithmetic structure to prove λ_min<1 uniformly without choosing the witness in advance. No claim of unrestricted LRC.