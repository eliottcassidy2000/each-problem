# S157: an exact Gaussian embedding of the runner Fourier products, and its degree-rate barrier

Actual source [mac-mini S157/HYP-8625](https://github.com/eliottcassidy2000/math/commit/d8b311b6d6089d638f33515f328defca3af5add2), including reflection and reported sinc/factorial experiment. The source correctly cautions that no NC2-to-LRC implication is established. The difference of measures is not an absolute barrier: homogeneous angular lifts exactly remove it for finite Fourier products. The assertion that monotone factorial weights cannot cancel is false for complex coefficients. E.g. L(x−1)=0 under L(x^j)=j!, and higher products require actual nonlinear tests. The source's separate Jacobian-conjecture assertions are not needed or established by this transfer.

## 1. Homogeneous angular lift

For any finite Laurent polynomials f_i(z)=Σ_{|k|≤D_i} c_{ik}z^k define
P_i(Z,W)=Σ_k c_{ik} Z^{D_i+k}W^{D_i−k}.
For the standard complex Gaussian with W=conjugate Z, put V=ZW. Then at Z=√V exp(iθ) the lift is V^{D_i} f_i(exp(2iθ)). The radius V is exponential of mean one, independent of uniform θ. For any nonnegative integer multiplicities a_i, exactly

E[∏ P_i^{a_i}] = (Σ_i D_i a_i)! CT(∏ f_i^{a_i}).

This identity also follows directly from exponent balance and L(V^r)=r!. It preserves arbitrary mixed powers. In particular a single Gaussian power E[(Σ λ_i P_i)^n] gives n! E[∏P_i] by the coefficient of ∏λ_i. If equal degrees are desired, choose all D_i≥their individual Fourier widths to be the same D. The algebraic lift is exact; the sinc/weight difference and powers/products distinction can be handled at finite degree, rather than treated as logical impossibility.

## 2. Strictly positive polynomial approximants do not prove strict clearance

Let δ∈(0,1/2), g=1_{||t||>δ}, v_i distinct positive integer speeds, Vmax=max v_i, M=max_t min_i||v_i t||, and A_m=∫∏ (g*J_m)(v_i t)dt, where J_m=F_m²/∫F_m² as in [S156](https://github.com/eliottcassidy2000/each-problem/commit/93afe9199b484ce38b13daf92bfe306fa8279d67). These functions are nonnegative trigonometric polynomials of degree ≤2m−2, strictly positive at every phase: the kernel is positive except finitely many points and the safe interval has positive length. Hence A_m>0 always, irrespective of M. Applying the preceding lift to f_i(z)=g*J_m evaluated at runner speed v_i gives exact normalized Gaussian mixed product A_m for every m. The positivity of each finite Gaussian mixed product says nothing by itself about the sign of M−δ.

There is, however, an exact three-regime degree-rate distinction:

- If M>δ, A_m→positive safe mass (by the uniform 3n/(2m) Fourier error).
- If M=δ, then for all sufficiently large m,
  (2/π⁴)^n /(8m Vmax) ≤ A_m ≤3n/(2m).
- If M<δ, setting ε=δ−M>0 gives A_m≤1/(16 m³ ε³) for every m≥2.

Proof of the lower bound in the weakly safe case M≥δ: choose weakly safe t₀. For |t−t₀|≤1/(16m Vmax), each phase moves by at most 1/(16m). At t₀ the phase lies in the closed safe arc of length ℓ=1−2δ. Choose the inward direction toward the arc's midpoint; it has width at least ℓ/2. Integrating the signed kernel shift over [1/(8m),1/(4m)] in that inward direction yields safe phase for every such nearby t (m≥2/ℓ suffices). On |u|≤1/(4m), sin(πm|u|)≥2m|u| and sin(π|u|)≤π|u|; hence F_m≥4m/π². Since ∫F_m²≤m, J_m≥16m/π⁴ on this interval. Its portion of length 1/(8m) gives each factor at least 2/π⁴. Integrate over the full interval of length 1/(8m Vmax) around t₀, working on the circle. At equality the upper follows from the strict safe set being empty and the uniform error.

If M<δ, at every t at least one runner's phase has distance ≥ε from the safe arc by the 1-Lipschitz circle distance. The corresponding convolution is bounded by the kernel mass at ||u||≥ε. We have F_m(u)≤1/(4m u²) on |u|≤1/2 and ∫F_m²≥2m/3. Thus J_m(u)≤3/(32m³u⁴) and its two-sided tail is ≤1/(16m³ε³). All other factors are at most one, giving the bound.

Consequently the actual weak LRC predicate M≥δ is equivalent, for each fixed bank, to liminf_{m→∞} m A_m>0 (with liminf infinite in the strictly feasible case). This is a quantitative Gaussian angular-lift formulation of the same predicate. Infeasible banks have m A_m→0, despite strictly positive A_m at every finite degree. The nullcone statement, which concerns exact vanishing of all polynomial moments of one fixed polynomial, does not provide this degree-uniform lower bound. A proof of such a lower bound at the target threshold would be an LRC proof; no such general bound is asserted here.

## 3. Context and next test

The precise link is via homogeneous angular lift, not monotonicity of factorial coefficients. The source's no-known-implication conclusion survives, for a sharper reason: quantitative control of varying degree is missing.

- [S156 finite positive Fourier error](https://github.com/eliottcassidy2000/each-problem/commit/93afe9199b484ce38b13daf92bfe306fa8279d67).
- [S155 nonlinear harmonic-cubic detector](https://github.com/eliottcassidy2000/each-problem/commit/4685eca1bbfd1a876242cc31743009f66e965ddf) distinguishes a fixed tower from varying radial degree.
- [S152 single-straddle tower](https://github.com/eliottcassidy2000/math/commit/b3f4dcc476f8ddf362bb950e570f290c134c23b3), [degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [finite Fredholm logarithm](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114).

The exact phase clipping proof [Shannon's interval peak compiler](https://github.com/eliottcassidy2000/each-problem/commit/64ab9b72057480edc1f19657befbf648e8d27652) supplies positive margin directly for structured banks. Can its literal interval-width bounds be converted to lower bounds for the normalized mixed moment at finite m, without already knowing clearance for the full bank? The unstructured 13-moving-speed LRC remains open.
