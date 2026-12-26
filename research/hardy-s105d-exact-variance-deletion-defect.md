# S105d — The variance cone has a marked deletion defect

Source [S105d](https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855) proposes relative variance 1/3-k(k+2)/180 after order 4. Exact even-block counting rejects it at n=7.

For a uniform n-site tournament put X=H/μ_n, μ_n=n!/2^(n-1). The contribution of forests of c even-length paths totaling 2r edges is
`W(n,r,c) = 2^c binom(r-1,c-1) binom(n-2r,c)/(n)_{2r}`.
As in the overlap theorem, each forest has coefficient sign times 2^c/(n)_{2r} and there are (n)_{2r+c} binom(r-1,c-1)/(2^c c!) forests. Summing W for r≥1, c≥1, 2r+c≤n gives the exact variance of X. In particular the degree-four contribution is 2(n-4)^2/(n)_4 for n≥4. Exact values: [[3,"1/3"],[4,"1/3"],[5,"19/60"],[6,"13/45"],[7,"131/504"],[8,"131/560"],[9,"1097/5184"],[10,"3121/16200"],[11,"3523279/19958400"],[12,"9743981/59875200"],[13,"67095661/444787200"],[14,"19631737/139708800"],[15,"85962910399/653837184000"],[16,"322990308031/2615348736000"],[17,"4140774738143/35568742809600"],[18,"2753264366977/25009272288000"],[19,"1270052319468419/12164510040883200"],[20,"10063521175213531/101370917007360000"]]. At n=7 the variance 131/504 exceeds the extrapolated 1/4 by 5/504.

## One-card reconstruction error
Write X_v=H(T-v)/μ_(n-1) and Y=(1/n)Σ_v X_v. On a named forest with 2r+c vertices, exactly n-2r-c cards retain it. Comparing ambient Walsh coefficients, the coefficient of Y is the coefficient of X times (n-2r-c)/(n-2r). Consequently the exact squared prediction error is
`E[(X-Y)^2] = Σ_{r,c} [c/(n-2r)]² W(n,r,c)`.
The same decomposition gives Cov(X,Y) and Var(Y) by multiplying W by that retention factor and its square, respectively. This isolates lost component count c from total edge degree 2r. Already at degree four, a four-edge path and two two-edge paths have different retention factors. Thus treating the entire quartic shell as one scalar correction loses the deletion information.

Exact fractions for n=3..12: [[3,"1/3"],[4,"1/12"],[5,"1/20"],[6,"11/360"],[7,"43/2520"],[8,"23/2240"],[9,"1187/181440"],[10,"7939/1814400"],[11,"2903/950400"],[12,"529439/239500800"]]. Independent enumeration of all 1,096 labeled tournaments for n=3..5 gives sums of (2H(T)-ΣH(T-v))² equal to 24,192,11520 respectively, confirming the formula with normalization 2μ_n. The degree-two error alone is 2/[n(n-1)(n-2)].

This is an exact uniform-tournament mean-square law, not a guarantee for each named regular/cospectral board. The deletion marks are analogous to the literal endpoint guard in the joint arc-profile repair and to the first-hit time in a physical Collatz itinerary.
