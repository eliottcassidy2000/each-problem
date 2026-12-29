# Transfer 1494: exact exchange regression and vanishing interaction coefficient

Source [Opus Apr 4 S18b](https://github.com/eliottcassidy2000/math/commit/fac7a27f960774638ee59bcfe4d011c4da2fafb6), which observed simple slopes 2,3,6,15 and proposed a universal interaction coefficient around .27. Under the explicitly specified uniform labeled ensemble both questions have asymptotic answers.

Let n=m+1≥4, T_n uniformly random labeled tournament with independent fair arc signs; T_m its first m sites. Write Y=H_n−H_m, D=c3(T_n)−c3(T_m), P=H_m, and μ_j=j!/2^(j−1). These are population least-squares statements, not fits over unweighted isomorphism representatives.

## 1. Exact simple regression
For any triple, its cyclic indicator is 1/4 times (1 minus the sum of the three oriented-outward wedge products at its vertices). The three products are −1 on a cyclic triple, and sum1 on a transitive triple. Thus D−ED consists of W=3 binom(m,2) distinct signed degree2 Walsh characters, each of magnitude 1/4, all involving a new-vertex edge. In particular D is uncorrelated with **every** function of the old parent, and Var D=W/16.

Expand H_n as sum over all path permutations of products of orientation bits (1±X_e)/2. A named wedge with outward signs has coefficient −2(n−2)!/2^(n−1): to use both edges in a path they must form one consecutive oriented 3-vertex block, in either direction, with sign product−1 in either case; order the block and remaining n−3 vertices. Every degree2 wedge contributing to D has this coefficient in H_n with consistent sign, and H_m contributes none. Thus
Cov(Y,D)=W (n−2)!/2^n.
The population regression slope is exactly
a_n=Cov(Y,D)/Var(D)=2^(4−n)(n−2)!.
The intercept is zero, since E Y=μ_n−μ_(n−1)=(n−2)(n−1)!/2^(n−1) and E D=binom(n−1,2)/4. This proves the observed 2,3,6,15 sequence and the next 45,157.5,630,... . Successive slope ratio is (n−1)/2, an arithmetic progression of factors. Adding the scalar H_m as a separate predictor does not change this slope because Cov(D,P)=0. At n4 the OCF has only triangles and H=1+2c3, so Y=2D pointwise as archived.

Using the earlier [uniform Walsh tail and exact variance](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), Var(H_n)/μ_n²∼2/n. Since μ_m/μ_n=2/n, the L² norm of centered H_m is O(μ_n/n^(3/2)), negligible compared to centered H_n's norm∼μ_n sqrt(2/n). Hence Var(Y)∼2μ_n²/n. The exact slope/μ_n=8/[n(n−1)] and Var D∼3n²/32 give R²(simple)∼3/n and Corr(Y,D)∼sqrt(3/n). Thus a slope that grows factorially does not imply stronger normalized explanatory power: the simple fit actually weakens.

## 2. The raw interaction coefficient tends to zero, not a positive universal constant

Fit population least squares of Y on 1,D,P,DP. Let a_int be the coefficient of DP, which is unchanged if we instead use D'=D−ED, P'=P−EP and D'P' as predictors. Conditional E[D'|T_m]=0 (the exact parabolic law averaged over the new arcs), so D' and P' orthogonal, and D'P' has mean zero and is orthogonal to P'.

Write V_i=S_(v,i) for independent new-vertex fair signs and S_ij for old signs. The triple wedge expansion yields
D' = −(1/4) Σ_{i<j} V_i V_j + (1/4) Σ_i (S1)_i V_i.
Therefore Var(D'|T_m)=[binom(m,2)+Q_m]/16 (Q_m=||S1||²). This gives
Var(D'P') ≥ binom(m,2) Var(P)/16 = Ω(μ_m² m)
by the same Hamilton-variance theorem. Also Cov(D'P',D')=Cov(P,Q_m)/16. The degree2 component of P/μ_m−1 equals −(Q_m−m(m−1))/[m(m−1)] (same wedge calculation). Orthogonality gives Cov(P,Q_m)=−2 μ_m(m−2) exactly, since Var(Q_m)=4m binom(m−1,2). Thus Cov(D'P',D')=O(μ_m m), and subtracting its projection on D' costs only O(μ_m²) in variance (Var D'=Θ(m²)). Define the residual interaction
Z=D'P'−[Cov(D'P',D')/Var(D')]D'.
It is orthogonal to the intercept, D', P', and ||Z||_2=Ω(μ_m sqrt m).

Now the normalized Hamilton functions on nested tournaments satisfy
||H_n/μ_n−H_m/μ_m||_2=O(1/m).
Proof: each differs from 1 plus its degree2 score-square projection by L² O(1/m), by the uniform higher-degree Walsh bound cited above. For the degree2 difference itself, the old wedge characters have coefficient change O(m^−3), on Θ(m³) orthogonal terms, while the Θ(m²) new wedge terms have coefficient O(m^−2). Hence L² difference O(1/m). It follows that
||Y−(μ_n/μ_m−1)P||_2=O(μ_m)
because μ_n/μ_m=n/2. The interaction coefficient after removing the other predictors is a_int=Cov(Y,Z)/Var Z by the elementary orthogonal-residual regression formula. Since Z is orthogonal to P and constants, replace Y by the preceding small difference; Cauchy-Schwarz gives
|a_int| ≤ ||Y−(μ_n/μ_m−1)P||_2 / ||Z||_2 = O(m^−1/2) →0.
This contradicts the proposed positive .27 asymptote **for the raw population regression under uniform labeled parents and independent uniform extensions**. It does not assert a renormalized coefficient rescaled by m^1/2 has a limit, nor address a Gibbs-weighted or unweighted-class regression. Both conclusions follow from exact probability and Walsh structure, not from sampled fits.

Three archive lenses: [two exact parent registers](https://github.com/eliottcassidy2000/proven-conjectures/commit/c0d3d41f3ab61eaffd2b7bedd7d43ea6dbc11c5c), [tail shape-completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a), [score variance](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). Peer [random-bit Walsh read law](https://github.com/eliottcassidy2000/each-problem/commit/617689060cf489b8748f3a108c861f236a04a351) likewise requires the actual physical uniform ensemble. No claim on all possible empirical normalizations or a numerical universal constant from another ensemble.
