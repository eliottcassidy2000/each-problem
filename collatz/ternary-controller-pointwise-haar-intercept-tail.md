# Pointwise power tail for the cheaper ternary controller's Haar intercept

2026-12-24. The [fractional intercept-moment result](https://github.com/eliottcassidy2000/each-problem/commit/2c42e155f79324477821041cdee2dd95ed5af401) supplies the stopped Haar tree law, the critical exponent q≈3.23945712099, and the positive finite moment remainder R_q. Its real-axis residue is A=R_q/alpha'_q, with alpha_s=(1+m_s+m_s^2)/7 and m_s=E[U^s]. The pointwise conclusion is
```
P(V>T) ~ (A/q) T^(-q).
```
This is the normalized intercept of the stopped Haar controller, not a pointwise bound on physical integer starts.

Use Theorem 3.1 of [Jelenković and Olvera-Cravioto, Implicit Renewal Theory and Power Tails on Trees](https://molvera.web.unc.edu/wp-content/uploads/sites/19443/2019/01/Jelenkovic_Olvera_WBP_AAP_final.pdf#page=5). The theorem is about a tail defect against one-weight marginals; we do not use its independent-coefficients recursive fixed-point corollary, which would discard genuine cross-child dependence here.

On a branch set C_1=U_2 U_3, C_2=U_3, C_3=1; on a leaf there are no weighted children. Put Z_i=C_i V_i on the branch and zero on a leaf. Each individual C_i is independent of its own V_i, conditional on the parent branching; the whole coefficient vector need not be independent of the whole child-intercept vector. Therefore the sum of marginal tails E sum_i 1(Z_i>t) is precisely the comparison tail in Theorem 3.1 with an independent external copy of V. The critical intensity satisfies E sum_i C_i^q=1, with logarithmic mean E sum_i C_i^q ln C_i=alpha'_q in (0,infinity); powers and the subcritical weight moment are finite by bounded U. All positive V-moments below q are finite by the earlier result.

The log of C_2 conditional on a branch is nonarithmetic even in the stronger translated-lattice sense. In the slope law U, the two leaf valuations 1 and 2 give positive atoms at 3/2 and 3/4. A root valuation 3 with all three child valuations 1 gives a further positive atom at (3/8)*(3/2)^3=81/64. Relative to the first log atom, the other differences are -ln 2 and 3 ln 3-5 ln 2, with irrational ratio (otherwise powers of 2 and 3 would agree).

It remains to check the absolute tail-defect integral, rather than merely its formal signed value. Set M=max_i Z_i, zero on a leaf. The actual V is at least M. By the layer-cake formula, the positive gaps from comparing P(V>t) to P(M>t), and from comparing sum_i P(Z_i>t) to P(M>t), integrate against q t^(q-1) to
```
E[V^q-M^q],    E[sum_i Z_i^q-M^q].
```
The second is finite because the nonmaximal powers are bounded by the sum of pairwise min(Z_i,Z_j)^q. Each pair minimum is at most Z_i^(q-1) Z_j; U is bounded and the child intercepts are independent across children with the required strictly subcritical moments. The first gap equals R_q plus the second. Thus the absolute signed integral is finite by the triangle inequality, and its signed value is R_q/q with weight t^(q-1). The cited theorem yields the constant R_q/(q alpha'_q)=A/q>0. No analytic continuation from the real moment pole is used.
