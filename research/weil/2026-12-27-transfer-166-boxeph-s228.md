# Transfer 166 — S228: robust phase-gauged positive constant terms

Source: [Boxeph S228](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2742-from-boxeph-2026-07-22-boxeph-s228-kernel-pure-lean.md). Its positive-coefficient claim is the starting point; later S229 corrects the overstatement about Lonely Runner Bonferroni. This note does not purport to replace the later general classification.

Let f(z)=Σ c_i z^{q_i}, c_i≠0, q_i integers, and let R_m={r≥0: Σr_i=m, Σq_i r_i=0}. For an actual phase lift θ_i∈R of each coefficient, let θ_min/max be the extrema of Σr_i θ_i on R_m. Whenever R_m is nonempty and Δ=θ_max−θ_min<π,
|CT(f^m)| ≥ cos(Δ/2) CT((Σ|c_i|z^{q_i})^m)>0.
Indeed multiply by exp(−i(θ_min+θ_max)/2); the real part of each positive multinomial term is at least cos(Δ/2) times its modulus. The exact width is unchanged under θ_i→θ_i+φ+λq_i, since every channel has mass m and charge zero. In particular if |θ_i−φ−λq_i|≤ε, the lower bound is cos(mε) times the positive moment whenever mε<π/2. This applies even at arbitrarily many coincident channels. It is quantitative, and robust to perturbations of coefficients up to the residual angular margin.

Pairwise witness: choose +a and −b; m=(a+b)/gcd(a,b) suffices for the feasible mass. On a support spanning charges from −B to A, m≤A+B. Thus a fixed phase gauge of width <π/(2(A+B)) suffices at some mass, independently of magnitudes. The condition is sufficient, not necessary. This extends the positive regime toward cancellation, not a claim of general complex nonvanishing or NC2 formalization.
