# Sharpness barrier for the rounded-Collatz lazy exponent inequality

24 December 2026. Answering the question following [the exact fixed-Q lazy exponent subsolution](https://github.com/eliottcassidy2000/each-problem/commit/772b8c3264a857a15883a66798208aae95187401). That argument uses positivity, the adjacent-level upper inequality and exact Haar mean. The resulting exponent log(3)/log(16) is optimal **from those three properties alone**. A stronger estimate must retain additional information about the physical digit loss, not merely tune the mixing cutoff.

## Abstract theorem
Let G_l=<3> mod 4^l with size N_1=2 and N_l=4^(l−1) for l≥2. In exponent coordinates let P be the lazy walk with probabilities 1/4,1/2,1/4 at shifts −1,0,1. Put a_l=1/(18·3^(l−1)).
Suppose a nonnegative family F_l:G_l→R obeys
- exact uniform mean a_l;
- F_l(s)≤(P F_(l−1))(s mod N_(l−1)) for l≥2.

The referenced theorem gives max F_h=O(h^−α), α=log_16 3. Conversely for each sufficiently large target H, there is a family satisfying both conditions **at every depth**, with F_H(0)≥c H^−α for an absolute c>0. One family can depend on the target; this rules out a universally stronger bound derived just from these abstract axioms, but makes no claim about one fixed physical Q.

## Construction
Take m≥2 minimal so N_m≥8√H. Then N_m<32√H for large H, and m≤H. For l≤m define F_l=a_l constant. Let I be the integer interval [−floor(N_m/4),floor(N_m/4)], identified without wrap inside each G_l, l≥m. For l>m define R_l=P F_(l−1) pulled back to G_l. It is nonnegative and everywhere ≤a_m by induction. Its total mass is N_l a_(l−1)=3N_l a_l. The target required mass is T_l=N_l a_l.

Retain every R_l(s) for s∈I, and multiply its outside values by a single factor c_l in [0,1] chosen to obtain total T_l. This is possible: the retained mass is at most a_m|I|≤a_m N_m≤T_l, since T_l=a_m N_m(4/3)^(l−m). Total available mass is 3T_l. Explicitly c_l=(T_l−sum_I R_l)/(3T_l−sum_I R_l). Thus positivity, the exact mean, the stated inequality, and the uniform bound F_l≤a_m all hold indefinitely.

At s=0 follow the lazy walk backwards from level H to m. For every path remaining in the literal interval I, the inside values underwent no loss. Since all omitted paths have nonnegative weight, F_H(0)≥a_m P(max_(t≤H−m)|S_t|≤floor(N_m/4)), where S starts at 0 with independent mean-zero increments in {−1,0,1}. The reduction maps cause no wrap along these paths because I embeds in every group at or above m. The maximal second moment bound (Kolmogorov's inequality) gives failure probability ≤ (H−m)/(2 floor(N_m/4)^2) ≤1/8 (N_m is a multiple of4, and floor(N_m/4)≥2√H). Finally a_m=N_m^(−log_4 3)/18 ≥ (32√H)^(−log_4 3)/18. Hence F_H(0)≥(7/144)32^(−log_4 3) H^−α.

This proves sharpness even with nonnegative explicit loss R_l−F_l, not merely a pointwise inequality. The constructed loss is a scalar gate and need not arise from the Fourier digit multiplier. To improve the real E_l bound, exploit the distribution of losses relative to that kernel, rather than positivity alone. In particular a uniform summable fixed-Q estimate cannot follow from the above three axioms.

## Source bridges
- [Restricted versus true observer](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261): the distinction is exactly between a scalar candidate and the realizable Fourier loss.
- [Finite window margin](https://github.com/eliottcassidy2000/math/commit/ed9cfdcacb07e09747a291e0f022ddda667a79fc): keep a physical interval, not merely average occupancy.
- [Partial core shadow](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83): preserving a named protected region can pay all aggregate constraints without touching its interior.

Compare the [moving-frequency triangle](https://github.com/eliottcassidy2000/each-problem/commit/f48947a1974cb6df9d231b285d84544808093e9e) and [harmonic Fisher ladder](https://github.com/eliottcassidy2000/each-problem/commit/e2038dd742ce5022b205a1c5f4e9c38c539d761d). They retain actual phase or prefix information absent from this relaxation. Neither summability nor ordinary Collatz is refuted; the obstruction is only to these abstract inequality methods.
