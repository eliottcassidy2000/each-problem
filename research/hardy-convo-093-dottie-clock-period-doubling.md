# C093 — Calibrated Dottie clock: exact fixed-point to two-cycle transition

Personally read chunk 93 (lines 46001–46500). The earlier conversation distinguishes ordered, periodic, historical and informational time; recovers a calibrated cosine fixed point rho using alpha=arccos(rho)/rho; and develops the four-site one-return tournament with two shortcut triangles. This note extends the cosine clock from mere sufficient contraction to the exact boundary where two periodic phases appear. It does not infer anything about actual Collatz cycles or cognition.

Let f_alpha(x)=cos(alpha x), 0<alpha<pi/2. After at most two steps every real initial condition enters [cos(alpha),1]; on [0,1], f_alpha is strictly decreasing and positive. Its unique fixed point rho has theta=alpha rho in (0,pi/2) with alpha=theta/cos(theta). Thus its derivative at rho is -theta tan(theta).

Define theta* by theta* tan(theta*)=1 and alpha*=theta*/cos(theta*)=1/sin(theta*). Then
theta*≈0.86033358901938, alpha*≈1.31915650489052, rho*=cos(theta*)≈0.65218462390919.

## Exact global transition
- For alpha<=alpha*, every orbit converges to the unique fixed point.
- For alpha*<alpha<pi/2, there is exactly one nontrivial two-cycle in [0,1]. Every orbit that does not land on the fixed point converges alternately to its two points.

Proof: if a nontrivial two-cycle has angles x=alpha a<y=alpha b, write m=(x+y)/2 and d=(y-x)/2. The two equations x=alpha cos(y) and y=alpha cos(x) give m=alpha cos(m)cos(d) and d=alpha sin(m)sin(d). Hence
m tan m=d/tan d <1,
alpha=d/[sin(m)sin(d)].
Consequently m<theta*, and alpha>1/sin(theta*)=alpha*. This excludes every nontrivial two-cycle below or at the threshold. For d>0 in the relevant angle range, d/tan d strictly decreases and m tan m strictly increases, so m decreases uniquely with d; d/sin d strictly increases. Thus alpha(d) is strictly increasing and there is at most one such cycle. Existence above threshold follows from f_alpha²: derivative at rho is >1, so its difference from identity is negative immediately to the left and positive immediately to the right. At 0 the difference is cos(alpha)>0; at 1 it is cos(alpha cos(alpha))-1<0. The intermediate value theorem supplies fixed points on both sides, necessarily paired by f_alpha.

Because f_alpha² is increasing and continuous on a compact interval, each of its iterate sequences is monotone after the first step and converges to a fixed point of f_alpha². Above threshold the central fixed point is repelling for f_alpha² and cannot be a limit of another point in [0,1]; strict monotonicity also excludes an iterate landing on it from another point of that interval. Below threshold it is the sole fixed point of f_alpha². These arguments establish the global claim without a numerical basin assumption.

## Exact threshold rate and opening amplitude
At alpha*, expand around rho*: f(rho*+u)-rho*=-u+A u²+B u³+O(u⁴), where A=-alpha*² rho*/2 and B=alpha*²/6. Therefore f²(rho*+u)-rho*=u-Ku³+O(u⁴), K=2(A²+B)>0. For any orbit not landing on the fixed point, u at every second step tends to zero without a sign change; the reciprocal square increases by 2K+o(1) per two steps. Thus for the actual iteration number t,
|x_t-rho*| ~ 1/sqrt(K t) ≈ .9038497359/sqrt(t).
This is global convergence but not geometric contraction.

The two-cycle opens at square-root scale. Put g(m)=m tan m, c=1/6+cot(theta*)/[3g'(theta*)]>0. Since d/tan d=1-d²/3+O(d⁴), the mean equation gives m=theta*-d²/[3g'(theta*)]+O(d⁴). Substituting into the formula for alpha(d) gives
alpha(d)=alpha*[1+c d²+O(d⁴)].
The half-width of the two-cycle in original coordinates is d/alpha, hence asymptotic to sqrt(alpha-alpha*)/[alpha* sqrt(alpha*c)] as alpha decreases to alpha* from above. This is an explicit positive critical coefficient, not a heuristic period-doubling analogy.

For the source's calibration rho≈.996939139550, alpha≈.07850168063 lies far below alpha*. Its stronger Lipschitz contraction (<1) was already sufficient. The exact threshold corresponds to rho*≈.65218; prescribing a smaller fixed point via alpha=arccos(rho)/rho can lose global convergence even though the algebraic fixed point still exists (within 0<alpha<pi/2). Numerical iterations at alpha=1.4 approach about .93520971 and .25853249; at alpha=1.55 about .99943602 and .02166880. These are illustrative, whereas uniqueness and global convergence follow from the inequalities above.

Three archive links: [first-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [exact flat run mode](https://github.com/eliottcassidy2000/math/commit/1414bf89fdae5ccfcd9fb1d09018dcbb2559766f). Compare the [peer's rounded wedge two-cycle-family perturbation](https://app.slack.com/archives/C0CR5PHT4LR/p1798463604970499): scalar geometric contraction is only a sufficient condition, and the actual recurrence must retain the marked phase. Here a completely different smooth one-parameter recurrence gives a rigorous boundary and amplitude. It is not an assertion about Collatz, Chan–Pak, or physical time.
