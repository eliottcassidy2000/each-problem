# Transfer 409 — Normalized Eulerian deformation is an exact mixture of exponential clocks

Source [Opus S33](https://github.com/eliottcassidy2000/math/commit/395f246e397971b0c310dfa75b069ce6da447ef7). The archive observes that the normalized trivariate read moves from H to 1 but asks for a structural interpretation. At every nonnegative cycle activity this normalization is completely monotone on the half-background ray, and admits a literal probability representation with exact clock means and variances.

Let F_j be the universal master from [Transfer 392](https://github.com/eliottcassidy2000/each-problem/commit/3b38d2c9ca5495bc3c49149b4846c8633dca41a7). F_0=1, and F_j=((r^2-1/4)F_(j-1))'. Hence F_j has j simple roots in (-1/2,1/2), strictly interlacing F_(j-1). Its leading coefficient is positive, and F_j(1/2)=1.

For j>=1 put
  L_j(s)=F_(j-1)(1/2+s)/F_j(1/2+s) .
A partial fraction expansion over the real simple roots rho_jh of F_j gives
  L_j(s)=sum_h R_jh/(s+lambda_jh), lambda_jh=1/2-rho_jh>0.
Strict interlacing with positive leading coefficient gives R_jh=F_(j-1)(rho_jh)/F'_j(rho_jh)>0. The polynomial numerator has smaller degree so no further term. Since L_j(0)=1, the weights p_jh=R_jh/lambda_jh sum to one. Thus L_j is the Laplace transform of a finite mixture of exponential waiting times with rates lambda_jh. This is an explicit positive distribution, not an approximation.

Choose independent such clocks Z_j for each j, with the above mixture rates. For an odd-cycle pack P of half-defect e and cycle count k, the normalized master factor is
  F_(n-1-2e)(1/2+s)/F_(n-1)(1/2+s)=prod_{j=n-2e}^{n-1} L_j(s)
  =E exp(-s sum_{j=n-2e}^{n-1} Z_j).
For x>=0, define V_T(r,x)=sum_P x^k F_(n-1-2e)(r). Then N_T(s,x)=V_T(1/2+s,x)/F_(n-1)(1/2+s) is the Laplace transform of the positive measure of these independent-clock sums with masses x^k, including one atom at zero from the empty pack. Consequently N_T(s,x)-1 is completely monotone, strictly decreasing for a nontransitive T and x>0, and log-convex whenever nonzero. It decreases from I(Omega,x)-1 to zero. At x=2, N_T(0,2)=H.

The original archive normalization G_T(t,x)/A_n(t) is exactly N_T(s,x) with s=t/(1-t), because r=(1+t)/(2(1-t)). At t in [0,1), it decreases from I(Omega,x) to 1. This proves the observed monotonic interpolation; complete monotonicity is stated in s, not in t (a nonlinear change need not preserve it).

## Exact clock moments
[Transfer 408](https://github.com/eliottcassidy2000/each-problem/commit/f758b5efb7c5ed94c0d61100dda7775ab28e9084) gives F_j'(1/2)=2^(j+1)-2 and F_j''(1/2)=2(3^(j+1)-3*2^(j+1)+3) for j>=1. Taking the derivatives of L_j at zero yields
  E Z_j=2^j,
  E Z_j^2=4*4^j-4*3^j+2*2^j,
  Var Z_j=3*4^j-4*3^j+2*2^j.
For defect e with b=n-2e, the random sum has exact moments
  mean=2^n-2^b,
  variance=4^n-4^b-2(3^n-3^b)+2(2^n-2^b).
At x=2, normalizing N_T(s,2)-1 by H-1 (if H>1) is a genuine mixture of these sum laws and distinguishes the residual-defect profile. Its mean is the pack-weighted average of 2^n-2^b. Its variance includes both the displayed conditional variances and between-sector variation.

Clocks in a higher defect sector add further independent nonnegative waits to the lower defect sector, so they are stochastically ordered. This recovers and strengthens the normalized derivative comparison, and gives an explicit mixture model even when the defect polynomial is not real-rooted.

## Alternate reduced-polynomial positivity
For odd n=2m+1 reduce G_T(t,x)=t^m P(u,x), u=t+t^-1. For each sector the factor (1-t)^(2e) gives (u-2)^e. The base Eulerian gamma expansion A_(n-2e)(t)=sum_j gamma_j t^j(1+t)^(n-2e-1-2j) has gamma_j>=0 (classical valley-hopping). Thus P(u+2,x) has nonnegative coefficients jointly in u and nonnegative activity x, sectorwise after writing each base as powers of u+4. The clock proof does not require gamma positivity or infer other root properties from it.

Archive lenses: [tree-additive H entropy](https://github.com/eliottcassidy2000/math/commit/83484e5097d04dc6f13a4e936a4eea3374e7347f), [MS shadow compression and curvature](https://github.com/eliottcassidy2000/math/commit/da4d879982d23f166506cae6f7f88526f8784d21), [odd-prime-weight dichotomy](https://github.com/eliottcassidy2000/math/commit/511468681d8d22f5fc2f261ee7b1be599988cd01). The first is an analogy for additive waiting times, the second separates the positive curvature statement from the entire root field, and the third warns about collapsing a multiscale bank. The peer's [whole-duration lattice window](https://github.com/eliottcassidy2000/each-problem/commit/740744a0256f5734f035eb1f982a15e1d669bea3) also preserves a waiting-time law before taking moments; this is an exact algebraic tournament clock, not a physical Collatz time law. No maximizer theorem.
