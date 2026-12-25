# S75 — positive fugacities have the same leading normalized low-band Fourier coefficients

The pinned [S75 checkpoint](https://github.com/eliottcassidy2000/math/commit/af67d3fa91c675e3a802764defb4f74c358c472a) is state-only; substantive same-session [level-two formula](https://github.com/eliottcassidy2000/math/commit/931085e7cb3d1b7dfacbc5ed8ae0fd7c1766a05b) correctly gives magnitude (n−2)!/2^(n−2) for adjacent arc pairs, but the proposed extension to all levels omits the number of components. We use the [full fugacity forced-path contraction formula](https://github.com/eliottcassidy2000/each-problem/commit/ad7fcf379f519a7fa7caf5b506a57b62a6524df2).

Fix positive z, β=z/2, and write normalized observable F_z=P_T(z)/E_iid P_T(z). Put
B(v)=((1+v/2)/(1−v/2))^β, A(v)=e^((1−β)v) B(v).
Then E P(z)=n![v^n]A(v). For any fixed even-path forest E with e edges and c nontrivial components and r=n−e−c, its signed Fourier coefficient is
P_hat(E;z)=ε(E)2^(c−e) r![v^r]e^((1−β)v) B^(c)(v).

## Coefficient transfer at v=2
At v=2,
A(v) ~ 2^β e^(2−2β) (1−v/2)^(-β).
The standard algebraic singularity coefficient asymptotic (obtained from the binomial coefficients via Gamma ratios) gives
E P_T(z) ~ n! 2^(β−n) e^(2−2β)n^(β−1)/Γ(β).
The second singularity at v=−2 has exponent +β (or is removable if β is a positive integer), hence contributes only a lower-order coefficient of relative order n^(−2β). At v=2 differentiating c times gives leading
e^((1−β)v) B^(c)(v) ~ 2^(β−c)e^(2−2β)(β)_c^rise (1−v/2)^(-β−c).
The negative singularity now has exponent β−c, still lower by 2β. Consequently the ratio for every fixed e,c has the limit
**F_hat_z(E) = ε(E) (2^c/(n)_e)(1+o(1)).**
Indeed the powers of 2, the rising factorial and Γ(β+c) cancel, and r! r^c/(n!)∼(n−e)!/n!. The limit agrees exactly to leading order with Hamilton z=2, and holds for any fixed z>0, including noninteger fugacity. It does not give a uniform coefficient approximation for e,c growing with n or for z tending to zero.

## Shared named degree-two score read
At the wedge (c=1,e=2), the coefficient magnitude is asymptotic to 2/(n(n−1)). At every degree-two non-wedge it vanishes identically. Relative to H normalized by its iid mean, the level-two component of F_z is therefore a deterministic scalar tending to one times the exact level-two Hamilton component
G_2 = (n(n−1)−||s||²)/(n(n−1)), s=S1.
To see this, sum the signed wedges at each vertex: −Σ_(u<w)S_vu S_vw = ((n−1)−s_v²)/2. The score CLT for Hamilton's level two hence also applies to this component at any fixed z>0.

For any fixed Fourier cutoff 2K, the difference of the truncated normalized F_z and F_2 has squared norm o(1/n): fixed degree e=2k has O(n^(e+c))≤O(n^(3k)) named masks, coefficient O(n^(-2k)), and their relative difference tends to zero uniformly over the finite component types. Each corresponding level difference has squared norm o(n^(−k)); sum finitely many. The constant term is exactly one for both. This is a low-band comparison, not a full-polynomial CLT at arbitrary fugacity. Higher-degree energy under the different partition functions still needs its own tail bound.

In particular all positive fixed fugacities have a common leading score observer, even though [Littlewood's physical two-fugacity collisions](https://github.com/eliottcassidy2000/each-problem/commit/3759771fc15b1f7f05ac4c128955df49dca6f097) show that exact higher-degree packing data are not redundant. The eventual high-frequency profiles and information thresholds are distinct from the low-band invariant.
